import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sampleMSMEs } from "@/data/sampleData"
import { formatCurrency, formatDate, getStatusColor, getSectorIcon, getBusinessTypeColor } from "@/lib/utils"
import { 
  Users, 
  Plus, 
  Search, 
  Filter,
  MapPin,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Building2,
  Award
} from "lucide-react"

export default function MSMEsPage() {
  const totalMSMEs = sampleMSMEs.length
  const verifiedMSMEs = sampleMSMEs.filter(msme => msme.verificationStatus === 'Verified').length
  const activeMSMEs = sampleMSMEs.filter(msme => msme.isActive).length
  const totalTurnover = sampleMSMEs.reduce((sum, msme) => sum + msme.annualTurnover, 0)

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">MSME Directory</h1>
            <p className="text-muted-foreground">
              Manage and monitor registered MSMEs on the platform
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add MSME
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total MSMEs</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalMSMEs}</div>
              <p className="text-xs text-muted-foreground">
                Registered businesses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verified MSMEs</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{verifiedMSMEs}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((verifiedMSMEs / totalMSMEs) * 100)}% verification rate
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active MSMEs</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeMSMEs}</div>
              <p className="text-xs text-muted-foreground">
                Currently active on platform
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Turnover</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalTurnover)}</div>
              <p className="text-xs text-muted-foreground">
                Combined annual turnover
              </p>
            </CardContent>
          </Card>
        </div>

        {/* MSME List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Registered MSMEs
            </CardTitle>
            <CardDescription>
              Complete list of MSMEs on the platform with their details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sampleMSMEs.map((msme) => (
                <div key={msme.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg font-semibold">
                        {getSectorIcon(msme.sector)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{msme.name}</h3>
                        <p className="text-muted-foreground">{msme.ownerName}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getStatusColor(msme.verificationStatus)}>
                            {msme.verificationStatus}
                          </Badge>
                          <Badge className={getBusinessTypeColor(msme.businessType)}>
                            {msme.businessType}
                          </Badge>
                          <Badge variant="outline">{msme.sector}</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-600">
                        {formatCurrency(msme.annualTurnover)}
                      </p>
                      <p className="text-xs text-muted-foreground">Annual Turnover</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{msme.location.cluster}, {msme.location.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{msme.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{msme.email}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Employees:</span>
                      <span className="ml-1 font-medium">{msme.employeeCount}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">GSTIN:</span>
                      <span className="ml-1 font-medium">{msme.gstin}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Green Credits:</span>
                      <span className="ml-1 font-medium text-green-600">{msme.greenCredits}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Joined:</span>
                      <span className="ml-1 font-medium">{formatDate(msme.registrationDate)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4 pt-4 border-t">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Onboarded via: <strong>{msme.onboardingSource}</strong></span>
                      {msme.localChampion && (
                        <span>Champion: <strong>Local Champion</strong></span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Profile
                      </Button>
                      <Button size="sm">
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
