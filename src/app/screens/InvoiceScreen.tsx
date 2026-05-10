import { useNavigate } from 'react-router';
import Navbar from '../components/Navbar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { mockInvoice } from '../data/mockData';
import { Download, FileText, Check, ArrowLeft } from 'lucide-react';

export default function InvoiceScreen() {
  const navigate = useNavigate();
  const invoice = mockInvoice;
  const isOverBudget = invoice.total > 2500;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Button variant="ghost" onClick={() => navigate('/my-trips')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to My Trips
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Invoice */}
          <div className="lg:col-span-2">
            {/* Invoice Header Card */}
            <div
              className="bg-card p-6 mb-6"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <h1 className="text-4xl text-primary mb-2">European Adventure</h1>
              <p className="text-muted-foreground mb-4">Paris, France • June 15-25, 2026</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Invoice ID</p>
                  <p className="font-medium">{invoice.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Generated Date</p>
                  <p className="font-medium">{invoice.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Travelers</p>
                  <p className="font-medium">{invoice.travelers.join(', ')}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Status</p>
                  <Badge
                    variant={invoice.status === 'paid' ? 'default' : 'outline'}
                    className={invoice.status === 'paid' ? 'bg-success' : 'border-accent text-accent-foreground'}
                    style={{ borderRadius: 'var(--radius-pill)' }}
                  >
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Line Items Table */}
            <div
              className="bg-card overflow-hidden"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">#</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-center">Qty</TableHead>
                      <TableHead className="text-right">Unit Cost</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {invoice.items.map((item, index) => (
                      <TableRow key={item.id}>
                        <TableCell className="font-mono text-muted-foreground">{index + 1}</TableCell>
                        <TableCell>
                          <Badge variant="outline" style={{ borderRadius: 'var(--radius-pill)' }}>
                            {item.category}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.description}</TableCell>
                        <TableCell className="text-center">{item.quantity}</TableCell>
                        <TableCell className="text-right font-mono">${item.unitCost.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-mono font-medium">${item.amount.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Totals */}
              <div className="border-t border-border p-6">
                <div className="max-w-sm ml-auto space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-mono">${invoice.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (5%)</span>
                    <span className="font-mono">${invoice.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="font-mono text-success">-${invoice.discount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="font-semibold text-lg">Grand Total</span>
                    <span className="font-bold text-xl font-mono">${invoice.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download Invoice
              </Button>
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Export as PDF
              </Button>
              <Button className="bg-success hover:bg-success/90 ml-auto">
                <Check className="w-4 h-4 mr-2" />
                Mark as Paid
              </Button>
            </div>
          </div>

          {/* Budget Insights Sidebar */}
          <div className="lg:col-span-1">
            <div
              className="bg-card p-6 sticky top-24"
              style={{ borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-card)' }}
            >
              <h3 className="text-xl font-semibold mb-6">Budget Insights</h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Total Budget</span>
                    <span className="font-semibold">$2,500.00</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Total Spent</span>
                    <span className={`font-semibold ${isOverBudget ? 'text-destructive' : 'text-accent'}`}>
                      ${invoice.total.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-border">
                    <span className="text-sm text-muted-foreground">Remaining</span>
                    <span className={`font-semibold ${isOverBudget ? 'text-destructive' : 'text-success'}`}>
                      {isOverBudget ? '-' : ''}${Math.abs(2500 - invoice.total).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Budget Status Circle */}
                <div className="aspect-square bg-muted rounded-full flex items-center justify-center my-6">
                  <div className="text-center">
                    <div className={`text-3xl font-bold ${isOverBudget ? 'text-destructive' : 'text-primary'}`}>
                      {Math.round((invoice.total / 2500) * 100)}%
                    </div>
                    <div className="text-sm text-muted-foreground">of Budget</div>
                  </div>
                </div>

                {isOverBudget && (
                  <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                    <p className="text-sm text-destructive font-medium">⚠️ Over Budget</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      You have exceeded your budget by ${(invoice.total - 2500).toFixed(2)}
                    </p>
                  </div>
                )}

                <Button variant="outline" className="w-full mt-4">
                  View Full Budget
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
