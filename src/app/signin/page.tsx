'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  User, 
  Lock, 
  Mail, 
  Phone, 
  Building, 
  MapPin, 
  FileText,
  ChevronRight,
  Shield,
  CheckCircle,
  Clock,
  Award
} from "lucide-react"
import Link from 'next/link'

export default function SignInPage() {
  const [activeTab, setActiveTab] = useState<'signin' | 'register'>('signin')
  const [userType, setUserType] = useState<'msme' | 'official' | 'bank'>('msme')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-xl">
              <Building className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                MSME Digital Platform
              </h1>
              <p className="text-slate-400 text-lg">Government of India Initiative</p>
            </div>
          </div>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Empowering Micro, Small & Medium Enterprises through digital transformation, 
            financial inclusion, and seamless government services.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left side - Sign In/Register Form */}
          <Card className="bg-slate-800/50 border border-blue-500/30 backdrop-blur-lg shadow-2xl">
            <CardHeader>
              <div className="flex gap-2 mb-4">
                <Button 
                  variant={activeTab === 'signin' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('signin')}
                  className="flex-1"
                >
                  Sign In
                </Button>
                <Button 
                  variant={activeTab === 'register' ? 'default' : 'outline'}
                  onClick={() => setActiveTab('register')}
                  className="flex-1"
                >
                  New Registration
                </Button>
              </div>
              
              {activeTab === 'register' && (
                <div className="flex gap-2 mb-4">
                  <Button 
                    variant={userType === 'msme' ? 'default' : 'outline'}
                    onClick={() => setUserType('msme')}
                    size="sm"
                    className="flex-1"
                  >
                    MSME
                  </Button>
                  <Button 
                    variant={userType === 'official' ? 'default' : 'outline'}
                    onClick={() => setUserType('official')}
                    size="sm"
                    className="flex-1"
                  >
                    Official
                  </Button>
                  <Button 
                    variant={userType === 'bank' ? 'default' : 'outline'}
                    onClick={() => setUserType('bank')}
                    size="sm"
                    className="flex-1"
                  >
                    Bank/FI
                  </Button>
                </div>
              )}

              <CardTitle className="text-white">
                {activeTab === 'signin' ? 'Welcome Back' : `New ${userType.toUpperCase()} Registration`}
              </CardTitle>
              <CardDescription className="text-slate-400">
                {activeTab === 'signin' 
                  ? 'Sign in to access your dashboard and services' 
                  : `Register your ${userType === 'msme' ? 'business' : 'organization'} to get started`
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeTab === 'signin' ? (
                <>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Email/Mobile</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Enter email or mobile number"
                        className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <input 
                        type="password" 
                        placeholder="Enter your password"
                        className="w-full pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded border-slate-600" />
                      <span className="text-sm text-slate-400">Remember me</span>
                    </label>
                    <a href="#" className="text-sm text-blue-400 hover:text-blue-300">Forgot password?</a>
                  </div>

                  <Link href="/">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white shadow-lg">
                      <User className="h-4 w-4 mr-2" />
                      Sign In to Dashboard
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">
                        {userType === 'msme' ? 'Business Name' : 'Organization Name'}
                      </label>
                      <input 
                        type="text" 
                        placeholder={userType === 'msme' ? 'Enter business name' : 'Enter organization name'}
                        className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Contact Person</label>
                      <input 
                        type="text" 
                        placeholder="Full name"
                        className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Email</label>
                      <input 
                        type="email" 
                        placeholder="business@example.com"
                        className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Mobile</label>
                      <input 
                        type="tel" 
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                  </div>

                  {userType === 'msme' && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-300">Business Sector</label>
                      <select className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <option value="">Select sector</option>
                        <option value="manufacturing">Manufacturing</option>
                        <option value="technology">Technology</option>
                        <option value="textiles">Textiles</option>
                        <option value="food">Food Processing</option>
                        <option value="services">Services</option>
                        <option value="handicrafts">Handicrafts</option>
                      </select>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Location</label>
                    <input 
                      type="text" 
                      placeholder="City, State"
                      className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>

                  <Link href="/application">
                    <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white shadow-lg">
                      <FileText className="h-4 w-4 mr-2" />
                      Proceed to Application
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </>
              )}
            </CardContent>
          </Card>

          {/* Right side - Platform Benefits */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-500/10 to-indigo-600/10 border border-blue-500/30 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-400" />
                  Secure & Trusted Platform
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">
                  Government-certified platform ensuring data security and privacy compliance.
                </p>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <span className="text-sm text-slate-400">256-bit SSL encryption</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-600/10 border border-green-500/30 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-400" />
                  Quick Processing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-300 mb-4">
                  Fast-track your applications with automated processing and real-time updates.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-400">2.5 days</span>
                  <span className="text-sm text-slate-400">Average processing time</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30 backdrop-blur-lg">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Award className="h-5 w-5 text-purple-400" />
                  Comprehensive Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  <Badge variant="outline" className="bg-purple-500/20 text-purple-300 border-purple-400/50">
                    Registration
                  </Badge>
                  <Badge variant="outline" className="bg-blue-500/20 text-blue-300 border-blue-400/50">
                    Financing
                  </Badge>
                  <Badge variant="outline" className="bg-green-500/20 text-green-300 border-green-400/50">
                    Marketplace
                  </Badge>
                  <Badge variant="outline" className="bg-orange-500/20 text-orange-300 border-orange-400/50">
                    Tenders
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
