import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { platformMetrics, sampleMSMEs, sampleInvoices, sampleOrders, sampleTenders } from "@/data/sampleData"
import { formatCurrency, formatDate, getStatusColor, getSectorIcon } from "@/lib/utils"
import Link from "next/link"
import { 
  Users, 
  TrendingUp, 
  FileText, 
  ShoppingCart, 
  Bell, 
  MapPin, 
  Award,
  Zap,
  DollarSign,
  Target,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Building2
} from "lucide-react"

export default function Dashboard() {
  const recentMSMEs = sampleMSMEs.slice(0, 3)
  const pendingInvoices = sampleInvoices.filter(inv => inv.discountingStatus === 'Available')
  const openOrders = sampleOrders.filter(order => order.status === 'Open')
  const newTenders = sampleTenders.slice(0, 2)

  return (
    <div className="p-4 sm:p-6 space-y-6 relative min-h-screen">
      {/* Floating notification indicator - positioned to avoid mobile header */}
      <div className="fixed top-20 lg:top-4 right-4 z-40 animate-bounce">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-2 rounded-full shadow-xl border border-green-400/40 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-xs sm:text-sm font-bold">Live</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800/95 via-blue-900/95 to-indigo-900/95 backdrop-blur-lg border border-blue-500/30 p-4 sm:p-6 rounded-lg mb-4 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 group">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 lg:gap-0">
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent group-hover:animate-pulse">
                MSME Digital Platform
              </h1>
            </div>
            
            <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-medium leading-relaxed">
              Empowering MSMEs through digital transformation and financial inclusion
            </p>
            
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-600/30 border border-green-400/40 px-3 py-1.5 rounded-full hover:scale-105 transition-transform duration-300 cursor-pointer">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-300 font-bold text-xs sm:text-sm">System Online</span>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-500/20 to-cyan-600/30 border border-blue-400/40 px-3 py-1.5 rounded-full hover:scale-105 transition-transform duration-300 cursor-pointer">
                <div className="flex items-center gap-2">
                  <Users className="h-3 w-3 text-blue-400" />
                  <span className="text-blue-300 font-bold text-xs sm:text-sm">5,842 Active</span>
                </div>
              </div>
              <div className="bg-gradient-to-r from-indigo-500/20 to-purple-600/30 border border-indigo-400/40 px-3 py-1.5 rounded-full hover:scale-105 transition-transform duration-300 cursor-pointer">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-3 w-3 text-indigo-400" />
                  <span className="text-indigo-300 font-bold text-xs sm:text-sm">99.9% Uptime</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 lg:flex-col xl:flex-row">
            <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 hover:rotate-1 group/btn">
              <MapPin className="h-4 w-4 mr-2 group-hover/btn:animate-bounce" />
              <span className="text-sm font-medium">Schedule Roadshow</span>
            </Button>
            <Link href="/signin">
              <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105 hover:-rotate-1 group/btn w-full">
                <Users className="h-4 w-4 mr-2 group-hover/btn:animate-pulse" />
                <span className="text-sm font-medium">New Registration</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Real-time Activity Ticker */}
      <div className="bg-gradient-to-r from-indigo-500/20 to-purple-600/30 border border-indigo-400/40 rounded-lg p-3 mb-4 overflow-hidden group hover:bg-indigo-500/30 transition-all duration-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Live Activity:</span>
          </div>
          <div className="flex-1 overflow-hidden">
            <div className="animate-scroll whitespace-nowrap text-sm text-slate-300 group-hover:text-white transition-colors">
              🎯 New MSME "TechCraft Solutions" registered • 💰 Invoice for ₹2.5L approved • 🤝 Marketplace order matched • 📢 Tender alert sent to 47 MSMEs • 🚀 Roadshow scheduled in Mumbai • ✅ Green credit awarded to EcoFriendly Textiles • 📊 Platform uptime: 99.9% • 👥 5,842 active users online
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="enhanced-card group hover:scale-105 transition-all duration-300 cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-200 group-hover:text-pink-300 transition-colors">Total MSMEs</CardTitle>
            <Users className="h-5 w-5 text-pink-400 group-hover:text-pink-300 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-pink-300 transition-colors">{platformMetrics.totalMSMEs.toLocaleString()}</div>
            <p className="text-xs text-slate-400 mt-2">
              <span className="text-green-400 font-semibold">+{platformMetrics.newSignUps}</span> new this week
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-3 group-hover:bg-slate-600 transition-colors">
              <div className="bg-gradient-to-r from-pink-400 to-purple-500 h-2 rounded-full w-3/4 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="enhanced-card group hover:scale-105 transition-all duration-300 cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-200 group-hover:text-green-300 transition-colors">Amount Financed</CardTitle>
            <DollarSign className="h-5 w-5 text-green-400 group-hover:text-green-300 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-green-300 transition-colors">{formatCurrency(platformMetrics.totalAmountFinanced)}</div>
            <p className="text-xs text-slate-400 mt-2">
              <span className="text-blue-400 font-semibold">{platformMetrics.totalInvoicesProcessed}</span> invoices processed
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-3 group-hover:bg-slate-600 transition-colors">
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full w-4/5 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="enhanced-card group hover:scale-105 transition-all duration-300 cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-200 group-hover:text-blue-300 transition-colors">Active Orders</CardTitle>
            <ShoppingCart className="h-5 w-5 text-blue-400 group-hover:text-blue-300 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-blue-300 transition-colors">{platformMetrics.totalOrders}</div>
            <p className="text-xs text-slate-400 mt-2">
              <span className="text-purple-400 font-semibold">{platformMetrics.successfulMatches}</span> successful matches
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-3 group-hover:bg-slate-600 transition-colors">
              <div className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full w-2/3 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>

        <Card className="enhanced-card group hover:scale-105 transition-all duration-300 cursor-pointer">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">Green Credits</CardTitle>
            <Award className="h-5 w-5 text-emerald-400 group-hover:text-emerald-300 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-emerald-300 transition-colors">{platformMetrics.greenCreditsAwarded}</div>
            <p className="text-xs text-slate-400 mt-2">
              <span className="text-green-400 font-semibold">Sustainability</span> incentives awarded
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2 mt-3 group-hover:bg-slate-600 transition-colors">
              <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-2 rounded-full w-3/5 animate-pulse"></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent MSMEs */}
        <Card className="lg:col-span-2 enhanced-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Users className="h-5 w-5 text-pink-400" />
              Recent MSME Registrations
            </CardTitle>
            <CardDescription className="text-slate-300">
              Latest businesses that joined the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMSMEs.map((msme) => (
                <div key={msme.id} className="flex items-center justify-between p-4 border border-purple-500/30 rounded-lg bg-gradient-to-r from-slate-800/50 to-purple-900/30 hover:from-slate-700/60 hover:to-purple-800/40 transition-all duration-300">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg">
                      {getSectorIcon(msme.sector)}
                    </div>
                    <div>
                      <p className="font-bold text-white text-lg">{msme.name}</p>
                      <p className="text-sm text-slate-300 font-medium">{msme.ownerName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="bg-blue-500/20 text-blue-300 border-blue-400/50 font-medium">{msme.sector}</Badge>
                        <Badge className="bg-green-500/20 text-green-300 border border-green-400/50 font-medium">
                          {msme.verificationStatus}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-pink-300">{msme.location.cluster}</p>
                    <p className="text-xs text-slate-400 font-medium">{formatDate(msme.registrationDate)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="enhanced-card group hover:scale-105 transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white group-hover:text-yellow-300 transition-colors">
              <Zap className="h-5 w-5 text-yellow-400 group-hover:animate-pulse" />
              Quick Actions
            </CardTitle>
            <CardDescription className="text-slate-300">
              Instant access to key platform functions
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start bg-gradient-to-r from-red-500/20 to-pink-600/30 text-white border border-red-400/40 hover:from-red-500/30 hover:to-pink-600/40 hover:scale-105 transition-all duration-300 group/btn" variant="outline">
              <FileText className="h-4 w-4 mr-2 text-red-400 group-hover/btn:animate-bounce" />
              <span className="font-medium">Process Invoice Discounting</span>
              <Badge className="ml-auto bg-gradient-to-r from-red-500 to-pink-600 text-white font-bold shadow-lg animate-pulse">
                {pendingInvoices.length}
              </Badge>
            </Button>
            
            <Button className="w-full justify-start bg-gradient-to-r from-blue-500/20 to-cyan-600/30 text-white border border-blue-400/40 hover:from-blue-500/30 hover:to-cyan-600/40 hover:scale-105 transition-all duration-300 group/btn" variant="outline">
              <Target className="h-4 w-4 mr-2 text-blue-400 group-hover/btn:animate-spin" />
              <span className="font-medium">Review Open Orders</span>
              <Badge className="ml-auto bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-bold shadow-lg animate-pulse">
                {openOrders.length}
              </Badge>
            </Button>
            
            <Button className="w-full justify-start bg-gradient-to-r from-green-500/20 to-emerald-600/30 text-white border border-green-400/40 hover:from-green-500/30 hover:to-emerald-600/40 hover:scale-105 transition-all duration-300 group/btn" variant="outline">
              <Bell className="h-4 w-4 mr-2 text-green-400 group-hover/btn:animate-pulse" />
              <span className="font-medium">Send Tender Alerts</span>
              <Badge className="ml-auto bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg animate-pulse">
                {platformMetrics.tenderAlertsSet}
              </Badge>
            </Button>
            
            <Button className="w-full justify-start bg-gradient-to-r from-purple-500/20 to-pink-600/30 text-white border border-purple-400/40 hover:from-purple-500/30 hover:to-pink-600/40 hover:scale-105 transition-all duration-300 group/btn" variant="outline">
              <MapPin className="h-4 w-4 mr-2 text-purple-400 group-hover/btn:animate-bounce" />
              <span className="font-medium">Plan Roadshow</span>
              <Badge className="ml-auto bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold shadow-lg animate-pulse">
                {platformMetrics.roadshowsCompleted}
              </Badge>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Tenders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Latest Tenders
            </CardTitle>
            <CardDescription>
              New opportunities for MSMEs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {newTenders.map((tender) => (
                <div key={tender.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm">{tender.title}</h4>
                    <Badge variant={tender.isGovernment ? "default" : "secondary"}>
                      {tender.isGovernment ? "Government" : "Private"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{tender.organization}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">{formatCurrency(tender.value)}</span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      Due: {formatDate(tender.deadline)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Platform Health */}
        <Card className="enhanced-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <TrendingUp className="h-5 w-5 text-green-400" />
              Platform Health
            </CardTitle>
            <CardDescription className="text-slate-300">
              Key performance indicators
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-600/30 border border-green-400/40 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-bold text-green-200">Active MSMEs</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{platformMetrics.activeMSMEs}</span>
                  <CheckCircle className="h-5 w-5 text-green-400" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-blue-500/20 to-cyan-600/30 border border-blue-400/40 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-bold text-blue-200">Avg. Processing Time</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{platformMetrics.averageProcessingTime} days</span>
                  <CheckCircle className="h-5 w-5 text-blue-400" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-600/30 border border-purple-400/40 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-bold text-purple-200">Customer Satisfaction</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{platformMetrics.customerSatisfactionScore}/5</span>
                  <CheckCircle className="h-5 w-5 text-purple-400" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-orange-500/20 to-amber-600/30 border border-orange-400/40 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-bold text-orange-200">Platform Uptime</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{platformMetrics.platformUptime}%</span>
                  <CheckCircle className="h-5 w-5 text-orange-400" />
                </div>
              </div>
              
              <div className="flex justify-between items-center p-4 rounded-lg bg-gradient-to-r from-indigo-500/20 to-blue-600/30 border border-indigo-400/40 hover:scale-105 transition-transform duration-300">
                <span className="text-sm font-bold text-indigo-200">WhatsApp Interactions</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-white">{platformMetrics.whatsappInteractions.toLocaleString()}</span>
                  <TrendingUp className="h-5 w-5 text-indigo-400" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
