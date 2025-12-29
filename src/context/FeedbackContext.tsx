"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { Screen, Feedback, FeedbackType, FeedbackPriority, FeedbackStatus, FeedbackContextType } from "@/types/flow";
import { INITIAL_SCREENS, INITIAL_FEEDBACK } from "@/data/mockData";

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

export function FeedbackProvider({ children }: { children: React.ReactNode }) {
  const [screens, setScreens] = useState<Screen[]>(INITIAL_SCREENS);
  const [feedback, setFeedback] = useState<Feedback[]>(INITIAL_FEEDBACK);
  const [deletedFeedback, setDeletedFeedback] = useState<Feedback[]>([]);
  const [unseenUpdates, setUnseenUpdates] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedScreens = localStorage.getItem("flowfix_screens");
    const savedFeedback = localStorage.getItem("flowfix_feedback");
    const savedDeletedFeedback = localStorage.getItem("flowfix_deleted_feedback");
    const savedUnseenUpdates = localStorage.getItem("flowfix_unseen_updates");
    
    if (savedScreens) {
      try {
        setScreens(JSON.parse(savedScreens));
      } catch (e) {
        console.error("Failed to load screens from localStorage", e);
      }
    }
    
    if (savedFeedback) {
      try {
        setFeedback(JSON.parse(savedFeedback));
      } catch (e) {
        console.error("Failed to load feedback from localStorage", e);
      }
    }

    if (savedDeletedFeedback) {
      try {
        setDeletedFeedback(JSON.parse(savedDeletedFeedback));
      } catch (e) {
        console.error("Failed to load deleted feedback from localStorage", e);
      }
    }

    if (savedUnseenUpdates) {
      try {
        setUnseenUpdates(JSON.parse(savedUnseenUpdates));
      } catch (e) {
        console.error("Failed to load unseen updates from localStorage", e);
      }
    }
    
    setMounted(true);
  }, []);

  // Save screens to localStorage when they change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("flowfix_screens", JSON.stringify(screens));
    }
  }, [screens, mounted]);

  // Save feedback to localStorage when it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("flowfix_feedback", JSON.stringify(feedback));
    }
  }, [feedback, mounted]);

  // Save deleted feedback to localStorage when it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("flowfix_deleted_feedback", JSON.stringify(deletedFeedback));
    }
  }, [deletedFeedback, mounted]);

  // Save unseen updates to localStorage when it changes
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("flowfix_unseen_updates", JSON.stringify(unseenUpdates));
    }
  }, [unseenUpdates, mounted]);

  const addScreen = useCallback((name: string, description: string) => {
    const newScreen: Screen = {
      id: Date.now().toString(),
      name,
      description,
    };
    setScreens((prev) => [...prev, newScreen]);
  }, []);

  const deleteScreen = useCallback((id: string) => {
    setScreens((prev) => prev.filter((s) => s.id !== id));
    setFeedback((prev) => prev.filter((f) => f.screenId !== id));
  }, []);

  const deleteFeedback = useCallback((id: string, reason: string) => {
    setFeedback((prev) => {
      const feedbackToDelete = prev.find(f => f.id === id);
      if (feedbackToDelete) {
        // Add to deleted feedback archive with reason and timestamp
        setDeletedFeedback((prevDeleted) => [...prevDeleted, { ...feedbackToDelete, deleteReason: reason }]);
      }
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const updateFeedbackStatus = useCallback((id: string, status: FeedbackStatus) => {
    setFeedback((prev) => {
      const updated = prev.map((f) => {
        if (f.id === id) {
          // Track any status change (admin updated the status) - mark as unseen update for user
          const currentStatus = f.status || "pending";
          if (status !== currentStatus) {
            setUnseenUpdates((prevUnseen) => {
              if (!prevUnseen.includes(id)) {
                return [...prevUnseen, id];
              }
              return prevUnseen;
            });
          }
          return { ...f, status };
        }
        return f;
      });
      return updated;
    });
  }, []);

  const addFeedback = useCallback(
    (
      screenId: string,
      type: FeedbackType,
      priority: FeedbackPriority,
      text: string,
      featureSuggestion?: string,
      screenshot?: string,
      screenUrl?: string
    ) => {
      const newFeedback: Feedback = {
        id: Date.now().toString(),
        screenId,
        type,
        priority,
        text,
        featureSuggestion,
        createdAt: new Date().toISOString(),
        status: "pending",
        screenshot,
        screenUrl,
      };
      setFeedback((prev) => [newFeedback, ...prev]);
    },
    []
  );

  const removeDeletedFeedback = useCallback((id: string) => {
    setDeletedFeedback((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const editScreen = useCallback((id: string, name: string, description: string) => {
    setScreens((prev) => prev.map(s => s.id === id ? { ...s, name, description } : s));
  }, []);

  const markAllUpdatesSeen = useCallback(() => {
    setUnseenUpdates([]);
  }, []);

  const value: FeedbackContextType = {
    screens,
    feedback,
    deletedFeedback,
    addScreen,
    deleteScreen,
    deleteFeedback,
    addFeedback,
    updateFeedbackStatus,
    removeDeletedFeedback,
    editScreen,
    unseenUpdates,
    markAllUpdatesSeen,
  };

  return (
    <FeedbackContext.Provider value={value}>
      {children}
    </FeedbackContext.Provider>
  );
}

export function useFeedback() {
  const context = useContext(FeedbackContext);
  if (context === undefined) {
    throw new Error("useFeedback must be used within a FeedbackProvider");
  }
  return context;
}
