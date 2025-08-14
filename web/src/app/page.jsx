import { BookOpen, Calendar, CheckSquare, Users, Clock, Search } from 'lucide-react';
import useUser from "@/utils/useUser";

function MainComponent() {
  const { data: user, loading } = useUser();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50">
        <div className="text-orange-600">Loading...</div>
      </div>
    );
  }

  if (user) {
    // Redirect authenticated users to dashboard
    if (typeof window !== 'undefined') {
      window.location.href = '/dashboard';
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-orange-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">College Companion</h1>
            </div>
            <div className="flex space-x-4">
              <a
                href="/account/signin"
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                Sign In
              </a>
              <a
                href="/account/signup"
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Your Academic Life,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600"> Organized</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Streamline your college experience with our comprehensive platform. 
            Manage timetables, track assignments, and stay organized with warm, 
            user-friendly tools designed for students.
          </p>
          <a
            href="/account/signup"
            className="inline-flex items-center bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-lg text-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all shadow-lg"
          >
            Start Your Journey
            <BookOpen className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Everything You Need for Academic Success
            </h3>
            <p className="text-lg text-gray-600">
              Powerful features designed to enhance your productivity and organization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Timetable Management */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Timetable Management</h4>
              <p className="text-gray-600">
                Create and manage your class schedules with ease. Never miss a lecture or important session again.
              </p>
            </div>

            {/* Assignment Tracking */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <CheckSquare className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Assignment Tracking</h4>
              <p className="text-gray-600">
                Keep track of all your assignments, deadlines, and priorities. Stay on top of your academic workload.
              </p>
            </div>

            {/* Smart Search */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Smart Search & Filter</h4>
              <p className="text-gray-600">
                Quickly find assignments, notes, and schedule items with powerful search and filtering capabilities.
              </p>
            </div>

            {/* Auto Cleanup */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Auto Cleanup</h4>
              <p className="text-gray-600">
                Automatically remove expired tasks and assignments to keep your workspace clean and organized.
              </p>
            </div>

            {/* Subject Organization */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">Subject Organization</h4>
              <p className="text-gray-600">
                Organize your courses and subjects with custom colors and detailed information for easy identification.
              </p>
            </div>

            {/* User-Friendly Interface */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-8 rounded-2xl border border-orange-100">
              <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">User-Friendly Design</h4>
              <p className="text-gray-600">
                Enjoy a warm, intuitive interface designed specifically for students with accessibility in mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Academic Experience?
          </h3>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of students who have already improved their organization and productivity.
          </p>
          <a
            href="/account/signup"
            className="inline-flex items-center bg-white text-orange-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-orange-50 transition-all shadow-lg"
          >
            Create Your Account
            <BookOpen className="ml-2 h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-orange-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-orange-600 mr-2" />
            <span className="text-gray-600">© 2025 College Companion. Built for students, by students.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MainComponent;