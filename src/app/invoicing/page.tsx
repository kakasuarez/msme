import Layout from '@/components/layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { sampleInvoices, sampleMSMEs } from "@/data/sampleData"
import { formatCurrency, formatDate, getStatusColor, calculateDiscountAmount, getAdvanceAmount } from "@/lib/utils"
import { 
  FileText, 
  Plus, 
  Search, 
  Filter,
  Clock,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Calendar,
  Building2
} from "lucide-react"

export default function InvoicingPage() {
  const totalInvoices = sampleInvoices.length
  const availableForDiscounting = sampleInvoices.filter(inv => inv.discountingStatus === 'Available').length
  const fundedInvoices = sampleInvoices.filter(inv => inv.discountingStatus === 'Funded').length
  const totalAmountProcessed = sampleInvoices
    .filter(inv => inv.discountingStatus === 'Funded')
    .reduce((sum, inv) => sum + (inv.advanceAmount || 0), 0)

  const getMSMEName = (msmeId: string) => {
    const msme = sampleMSMEs.find(m => m.id === msmeId)
    return msme ? msme.name : 'Unknown MSME'
  }

  return (
    <Layout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Invoice Discounting</h1>
            <p className="text-muted-foreground">
              Manage and process invoice financing requests from MSMEs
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
              New Application
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalInvoices}</div>
              <p className="text-xs text-muted-foreground">
                All invoice applications
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available for Discounting</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{availableForDiscounting}</div>
              <p className="text-xs text-muted-foreground">
                Pending approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Funded Invoices</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{fundedInvoices}</div>
              <p className="text-xs text-muted-foreground">
                Successfully processed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Amount Disbursed</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalAmountProcessed)}</div>
              <p className="text-xs text-muted-foreground">
                Total funding provided
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Invoice Processing Flow */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Invoice Processing Flow
            </CardTitle>
            <CardDescription>
              How invoice discounting works on the platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 border rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold mb-2">Upload Invoice</h3>
                <p className="text-sm text-muted-foreground">MSME uploads verified invoice with buyer details</p>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="font-semibold mb-2">Verification</h3>
                <p className="text-sm text-muted-foreground">Platform verifies invoice authenticity and buyer creditworthiness</p>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold mb-2">Rate Calculation</h3>
                <p className="text-sm text-muted-foreground">Discount rate calculated based on risk assessment</p>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold mb-2">Funding</h3>
                <p className="text-sm text-muted-foreground">Advance amount disbursed to MSME account</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Invoice List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Invoice Applications
            </CardTitle>
            <CardDescription>
              All invoice discounting requests and their current status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sampleInvoices.map((invoice) => (
                <div key={invoice.id} className="border rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                        INV
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{invoice.invoiceNumber}</h3>
                        <p className="text-muted-foreground">{getMSMEName(invoice.msmeId)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge className={getStatusColor(invoice.status)}>
                            {invoice.status}
                          </Badge>
                          {invoice.discountingStatus && (
                            <Badge className={getStatusColor(invoice.discountingStatus)}>
                              {invoice.discountingStatus}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-green-600">
                        {formatCurrency(invoice.amount)}
                      </p>
                      <p className="text-xs text-muted-foreground">Invoice Amount</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Issue:</span>
                        <span className="ml-1 font-medium">{formatDate(invoice.issueDate)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <span className="text-muted-foreground">Due:</span>
                        <span className="ml-1 font-medium">{formatDate(invoice.dueDate)}</span>
                      </div>
                    </div>
                    {invoice.discountRate && (
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-muted-foreground">Rate:</span>
                          <span className="ml-1 font-medium">{invoice.discountRate}%</span>
                        </div>
                      </div>
                    )}
                    {invoice.advanceAmount && (
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <span className="text-muted-foreground">Advance:</span>
                          <span className="ml-1 font-medium text-green-600">{formatCurrency(invoice.advanceAmount)}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground">{invoice.description}</p>
                    {invoice.attachments.length > 0 && (
                      <div className="mt-2">
                        <span className="text-xs text-muted-foreground">Attachments: </span>
                        {invoice.attachments.map((attachment, index) => (
                          <span key={index} className="text-xs text-blue-600 mr-2">{attachment}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      {invoice.discountingStatus === 'Available' && (
                        <span className="flex items-center gap-1">
                          <AlertCircle className="h-4 w-4 text-yellow-500" />
                          Ready for processing
                        </span>
                      )}
                      {invoice.discountingStatus === 'Funded' && (
                        <span className="flex items-center gap-1">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          Successfully funded
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      {invoice.discountingStatus === 'Available' && (
                        <Button size="sm">
                          Process Now
                        </Button>
                      )}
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
