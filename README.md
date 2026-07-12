# StoreIt - Cloud Storage Application

A modern cloud storage solution built for Semester 5 cloud computing project. StoreIt provides a secure, user-friendly platform for storing, managing, and sharing files in the cloud.

## 🚀 Features

- **File Management**: Upload, download, and organize your files in the cloud
- **Secure Authentication**: User authentication powered by Appwrite
- **Real-time Updates**: Live synchronization of file changes
- **Responsive Design**: Beautiful UI that works seamlessly on all devices
- **File Sharing**: Share files with others securely
- **Dark Mode Support**: Comfortable viewing experience with theme switching
- **Analytics Dashboard**: Track your storage usage and file statistics

## 🛠️ Tech Stack

- **Frontend**: Next.js 15.3.4 with React 19
- **Styling**: Tailwind CSS with custom animations
- **Backend**: Appwrite (node-appwrite SDK)
- **UI Components**: Radix UI for accessible component primitives
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization
- **Type Safety**: TypeScript
- **Dev Tools**: ESLint, Tailwind CSS Postcss

## 📋 Language Composition

- TypeScript: 82.3%
- CSS: 17.3%
- JavaScript: 0.4%

## 📦 Installation

### Prerequisites
- Node.js 18.x or higher
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Aenansh/cloud-project-sem-5.git
cd cloud-project-sem-5
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env.local` file with your Appwrite configuration:
```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=your_appwrite_endpoint
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
APPWRITE_API_KEY=your_api_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 Available Scripts

- `npm run dev` - Start the development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## 📁 Project Structure

```
cloud-project-sem-5/
├── app/              # Next.js app directory
├── components/       # Reusable React components
├── lib/             # Utility functions and helpers
├── public/          # Static assets
├── styles/          # Global styles and Tailwind config
└── package.json     # Project dependencies
```

## 🔐 Security Features

- Secure user authentication with Appwrite
- Input validation using Zod schema validation
- Protected routes and API endpoints
- Secure file upload and download mechanisms

## 🎨 UI/UX

- **Modern Design**: Clean and intuitive interface
- **Accessible Components**: Built with Radix UI for WCAG compliance
- **Smooth Animations**: Tailwind CSS animations for delightful interactions
- **Dark Mode**: Automatic theme detection with next-themes
- **Responsive Layout**: Mobile-first design approach

## 📊 Key Dependencies

| Package | Purpose |
|---------|---------|
| next | React framework |
| react-hook-form | Form state management |
| zod | Schema validation |
| @radix-ui/* | Accessible UI components |
| appwrite | Backend services |
| recharts | Data visualization |
| tailwindcss | Utility-first CSS |

## 🚀 Deployment

The application is ready to be deployed on Vercel or any Node.js hosting platform.

### Vercel Deployment

1. Push your code to GitHub
2. Connect the repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy!

## 📝 License

This project is part of the Semester 5 cloud computing curriculum.

## 👨‍💻 Author

- **Aenansh** - [GitHub Profile](https://github.com/Aenansh)

## 📅 Project Timeline

- **Created**: November 13, 2025
- **Last Updated**: January 2, 2026

## 💡 Future Enhancements

- [ ] Collaborative file editing
- [ ] Advanced search and filtering
- [ ] File versioning and recovery
- [ ] Team collaboration features
- [ ] API documentation
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on the [GitHub repository](https://github.com/Aenansh/cloud-project-sem-5/issues).

---

**Happy storing! 📦**
