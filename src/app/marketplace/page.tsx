import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sampleOrders, sampleTenders } from "@/data/sampleData"
import { formatCurrency, formatDate, getStatusColor } from "@/lib/utils"
import { 
  ShoppingCart, 
  Bell, 
  Plus, 
  Search,
  Clock,
  MapPin,
  Building2
} from "lucide-react"

export default function MarketplacePage() {
  return (
    <Layout>
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Marketplace</h1>
            <p className="text-muted-foreground">
              Connect buyers and suppliers, discover new opportunities
            </p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Post Order
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Active Orders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleOrders.map((order) => (
                <div key={order.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium">{order.title}</h4>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{order.description}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-green-600">{formatCurrency(order.budget)}</span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDate(order.deadline)}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Latest Tenders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Government Tenders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {sampleTenders.map((tender) => (
                <div key={tender.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-sm">{tender.title}</h4>
                    <Badge variant="default">Government</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{tender.organization}</p>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-blue-600">{formatCurrency(tender.value)}</span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDate(tender.deadline)}
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  )
}
