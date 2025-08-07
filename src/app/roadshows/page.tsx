import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sampleRoadshows } from "@/data/sampleData"
import { formatDate, getStatusColor } from "@/lib/utils"
import { 
  MapPin, 
  Plus, 
  Calendar,
  Users,
  Target,
  TrendingUp
} from "lucide-react"

export default function RoadshowsPage() {
  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Roadshows</h1>
            <p className="text-muted-foreground">
              Mobile outreach campaigns to onboard MSMEs
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Roadshow
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">Roadshows finished</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">MSMEs Onboarded</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">245</div>
              <p className="text-xs text-muted-foreground">Total sign-ups</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Conversion rate</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Roadshow Calendar
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {sampleRoadshows.map((roadshow) => (
              <div key={roadshow.id} className="border rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{roadshow.title}</h3>
                    <p className="text-muted-foreground">{roadshow.location.area}</p>
                    <Badge className={getStatusColor(roadshow.status)} variant="outline">
                      {roadshow.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{formatDate(roadshow.date)}</p>
                    <p className="text-xs text-muted-foreground">{roadshow.duration} hours</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{roadshow.actualAttendees}/{roadshow.expectedAttendees} attended</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <span>{roadshow.signUps} sign-ups</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span>{roadshow.onboardedMSMEs} onboarded</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span>⭐ {roadshow.feedback.rating}/5</span>
                  </div>
                </div>

                {roadshow.status === 'Completed' && (
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-green-800">
                      Successfully onboarded {roadshow.onboardedMSMEs} MSMEs with {roadshow.feedback.rating}/5 rating
                    </p>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Layout>
  )
}
