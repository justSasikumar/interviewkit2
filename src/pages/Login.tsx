import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, BookOpen } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginWithEmail, signupWithEmail, loginWithGoogle } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: ''
  });

  // HANDLE INPUT CHANGE
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // GOOGLE LOGIN
  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      console.log("Google login successful");
      
      // Navigate to home page after successful login
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  // EMAIL LOGIN / SIGNUP
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isSignUp) {
        if (formData.password !== formData.confirmPassword) {
          alert("Passwords do not match");
          return;
        }

        await signupWithEmail(formData.email, formData.password);
        console.log("Account created");
      } else {
        await loginWithEmail(formData.email, formData.password);
        console.log("Login successful");
      }

      // Navigate to home page after successful login/signup
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-green-700 to-green-800 rounded-lg flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">Learn from Scracth</span>
          </div>
        </div>

        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-green-950/30 p-8">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-gray-400">
              {isSignUp
                ? 'Join thousands preparing for tech interviews'
                : 'Sign in to continue your learning journey'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {isSignUp && (
              <div>
                <label className="block text-sm text-gray-300 mb-2">Full Name</label>

                <div className="relative">

                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 py-3 bg-gray-800/50 border border-green-950/30 rounded-lg text-white"
                    placeholder="John Doe"
                  />

                </div>
              </div>
            )}

            {/* EMAIL */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>

              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 py-3 bg-gray-800/50 border border-green-950/30 rounded-lg text-white"
                  placeholder="you@example.com"
                  required
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>

              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 py-3 bg-gray-800/50 border border-green-950/30 rounded-lg text-white"
                  placeholder="••••••••"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3"
                >
                  {showPassword
                    ? <EyeOff className="w-5 h-5 text-gray-400" />
                    : <Eye className="w-5 h-5 text-gray-400" />
                  }
                </button>

              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Confirm Password
                </label>

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full py-3 px-3 bg-gray-800/50 border border-green-950/30 rounded-lg text-white"
                  placeholder="••••••••"
                  required
                />

              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full py-3 text-white rounded-lg bg-gradient-to-r from-green-700 to-green-800"
            >
              {isSignUp ? 'Create Account' : 'Sign In'}
            </button>

          </form>

          {/* GOOGLE LOGIN */}
          <div className="mt-6">

            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 bg-gray-800 text-white rounded-lg"
            >
              Continue with Google
            </button>

          </div>

          <div className="mt-6 text-center">

            <p className="text-gray-400">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}

              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="ml-2 text-green-500"
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>

            </p>

          </div>

        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="text-gray-400">
            ← Back to Lfs
          </Link>
        </div>

      </div>
    </div>
  );
}