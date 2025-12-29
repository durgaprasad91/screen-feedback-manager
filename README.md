# FlowFix - User Feedback Management System

A modern, full-stack feedback management application built with Next.js, React, and TypeScript. FlowFix helps teams collect, manage, and respond to user feedback efficiently.

![FlowFix](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)

## 🚀 Features

### For Users
- **Submit Feedback**: Easy-to-use form to submit feedback on any screen/page
- **Track Status**: Real-time notifications when admins update your feedback status
- **Screenshot Support**: Attach screenshots to better illustrate issues
- **URL Tracking**: Include page URLs for context
- **My Feedback Dashboard**: View all your submitted feedback in one place
- **Delete with Reason**: Remove feedback with optional deletion reasons

### For Admins
- **Admin Dashboard**: Comprehensive dashboard to manage all feedback
- **Screen Management**: Create, edit, and manage screens/pages
- **Status Updates**: Update feedback status (Pending → In Review → Addressed)
- **Unlisted Screens**: Handle feedback for screens not in the list
- **Archive System**: View deleted feedback with deletion reasons
- **Priority Management**: Filter and manage feedback by priority (High/Medium/Low)
- **Real-time Notifications**: Get notified about new unlisted screens and deleted feedback

### Technical Features
- **Local Storage**: All data persisted in browser localStorage
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Updates**: Instant notifications and status updates
- **Type Safety**: Full TypeScript implementation
- **Modern UI**: Beautiful gradient designs with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 14.2
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 3.4
- **State Management**: React Context API
- **UI Components**: Custom components with modern design

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd flowfix-ready
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Key Highlights

- ✅ **Complete CRUD Operations**: Create, read, update, and delete feedback
- ✅ **Smart Notifications**: Real-time notification system for status updates
- ✅ **Archive Management**: Track deleted feedback with reasons
- ✅ **Unlisted Screen Handling**: Support for feedback on screens not in the list
- ✅ **Screenshot & URL Support**: Rich media support for better context
- ✅ **Priority System**: Organize feedback by priority levels
- ✅ **Responsive Design**: Mobile-first approach with beautiful UI
- ✅ **Type-Safe**: Full TypeScript coverage for better development experience

## 📱 Pages

- **Home** (`/`): Landing page with project overview
- **Submit Feedback** (`/feedback`): User feedback submission form
- **My Feedback** (`/my-feedback`): User dashboard to view their feedback
- **Admin Dashboard** (`/admin`): Admin panel to manage all feedback
- **Archive** (`/admin/archive`): View deleted feedback archive

## 🔐 Admin Access

Default admin password: `admin123` (can be changed in `AdminAuthContext.tsx`)

## 📸 Screenshots

*Add your screenshots here to showcase the application*

## 🎨 Design Philosophy

FlowFix follows a modern, clean design approach with:
- Gradient backgrounds for visual appeal
- Card-based layouts for better organization
- Smooth transitions and animations
- Intuitive navigation
- Mobile-responsive design

## 🚧 Future Enhancements

- [ ] Backend integration (currently uses localStorage)
- [ ] User authentication system
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Export functionality
- [ ] Multi-language support

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for better user feedback management

---

**Ready to improve your feedback workflow? Start using FlowFix today!** 🚀

