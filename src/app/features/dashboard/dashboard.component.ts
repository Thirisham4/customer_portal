import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatChipsModule } from '@angular/material/chips';
import { CustomerService } from '../../core/services/customer.service';
import { Inquiry, SalesOrder, Delivery } from '../../core/models/customer.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatTabsModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatChipsModule
  ],
  template: `
    <div class="container">
      <h1>Dashboard</h1>
      
      <mat-card>
        <mat-tab-group>
          <mat-tab label="Inquiries">
            <div class="tab-content">
              <div class="table-header">
                <h2>Customer Inquiries</h2>
                <mat-form-field appearance="outline">
                  <mat-label>Search inquiries...</mat-label>
                  <input matInput (keyup)="applyFilter($event, 'inquiries')" placeholder="Search">
                  <mat-icon matSuffix>search</mat-icon>
                </mat-form-field>
              </div>
              
              <div class="table-container">
                <table mat-table [dataSource]="inquiries" class="full-width">
                  <ng-container matColumnDef="inquiryNumber">
                    <th mat-header-cell *matHeaderCellDef>Inquiry #</th>
                    <td mat-cell *matCellDef="let inquiry">{{ inquiry.inquiryNumber }}</td>
                  </ng-container>

                  <ng-container matColumnDef="date">
                    <th mat-header-cell *matHeaderCellDef>Date</th>
                    <td mat-cell *matCellDef="let inquiry">{{ inquiry.date | date }}</td>
                  </ng-container>

                  <ng-container matColumnDef="status">
                    <th mat-header-cell *matHeaderCellDef>Status</th>
                    <td mat-cell *matCellDef="let inquiry">
                      <mat-chip [color]="getStatusColor(inquiry.status)">
                        {{ inquiry.status }}
                      </mat-chip>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="amount">
                    <th mat-header-cell *matHeaderCellDef>Amount</th>
                    <td mat-cell *matCellDef="let inquiry">{{ inquiry.amount | currency }}</td>
                  </ng-container>

                  <ng-container matColumnDef="description">
                    <th mat-header-cell *matHeaderCellDef>Description</th>
                    <td mat-cell *matCellDef="let inquiry">{{ inquiry.description }}</td>
                  </ng-container>

                  <tr mat-header-row *matHeaderRowDef="inquiryColumns"></tr>
                  <tr mat-row *matRowDef="let row; columns: inquiryColumns;"></tr>
                </table>
              </div>
            </div>
          </mat-tab>

          <mat-tab label="Sales Orders">
            <div class="tab-content">
              <div class="table-header">
                <h2>Sales Orders</h2>
                <mat-form-field appearance="outline">
                  <mat-label>Search orders...</mat-label>
                  <input matInput (keyup)="applyFilter($event, 'orders')" placeholder="Search">
                  <mat-icon matSuffix>search</mat-icon>
                </mat-form-field>
              </div>
              
              <div class="table-container">
                <table mat-table [dataSource]="salesOrders" class="full-width">
                  <ng-container matColumnDef="orderNumber">
                    <th mat-header-cell *matHeaderCellDef>Order #</th>
                    <td mat-cell *matCellDef="let order">{{ order.orderNumber }}</td>
                  </ng-container>

                  <ng-container matColumnDef="date">
                    <th mat-header-cell *matHeaderCellDef>Order Date</th>
                    <td mat-cell *matCellDef="let order">{{ order.date | date }}</td>
                  </ng-container>

                  <ng-container matColumnDef="status">
                    <th mat-header-cell *matHeaderCellDef>Status</th>
                    <td mat-cell *matCellDef="let order">
                      <mat-chip [color]="getStatusColor(order.status)">
                        {{ order.status }}
                      </mat-chip>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="amount">
                    <th mat-header-cell *matHeaderCellDef>Amount</th>
                    <td mat-cell *matCellDef="let order">{{ order.amount | currency }}</td>
                  </ng-container>

                  <ng-container matColumnDef="deliveryDate">
                    <th mat-header-cell *matHeaderCellDef>Delivery Date</th>
                    <td mat-cell *matCellDef="let order">{{ order.deliveryDate | date }}</td>
                  </ng-container>

                  <ng-container matColumnDef="description">
                    <th mat-header-cell *matHeaderCellDef>Description</th>
                    <td mat-cell *matCellDef="let order">{{ order.description }}</td>
                  </ng-container>

                  <tr mat-header-row *matHeaderRowDef="orderColumns"></tr>
                  <tr mat-row *matRowDef="let row; columns: orderColumns;"></tr>
                </table>
              </div>
            </div>
          </mat-tab>

          <mat-tab label="Deliveries">
            <div class="tab-content">
              <div class="table-header">
                <h2>Deliveries</h2>
                <mat-form-field appearance="outline">
                  <mat-label>Search deliveries...</mat-label>
                  <input matInput (keyup)="applyFilter($event, 'deliveries')" placeholder="Search">
                  <mat-icon matSuffix>search</mat-icon>
                </mat-form-field>
              </div>
              
              <div class="table-container">
                <table mat-table [dataSource]="deliveries" class="full-width">
                  <ng-container matColumnDef="deliveryNumber">
                    <th mat-header-cell *matHeaderCellDef>Delivery #</th>
                    <td mat-cell *matCellDef="let delivery">{{ delivery.deliveryNumber }}</td>
                  </ng-container>

                  <ng-container matColumnDef="date">
                    <th mat-header-cell *matHeaderCellDef>Date</th>
                    <td mat-cell *matCellDef="let delivery">{{ delivery.date | date }}</td>
                  </ng-container>

                  <ng-container matColumnDef="status">
                    <th mat-header-cell *matHeaderCellDef>Status</th>
                    <td mat-cell *matCellDef="let delivery">
                      <mat-chip [color]="getStatusColor(delivery.status)">
                        {{ delivery.status }}
                      </mat-chip>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="orderNumber">
                    <th mat-header-cell *matHeaderCellDef>Order #</th>
                    <td mat-cell *matCellDef="let delivery">{{ delivery.orderNumber }}</td>
                  </ng-container>

                  <ng-container matColumnDef="trackingNumber">
                    <th mat-header-cell *matHeaderCellDef>Tracking #</th>
                    <td mat-cell *matCellDef="let delivery">{{ delivery.trackingNumber }}</td>
                  </ng-container>

                  <ng-container matColumnDef="items">
                    <th mat-header-cell *matHeaderCellDef>Items</th>
                    <td mat-cell *matCellDef="let delivery">{{ delivery.items.length }} item(s)</td>
                  </ng-container>

                  <tr mat-header-row *matHeaderRowDef="deliveryColumns"></tr>
                  <tr mat-row *matRowDef="let row; columns: deliveryColumns;"></tr>
                </table>
              </div>
            </div>
          </mat-tab>
        </mat-tab-group>
      </mat-card>
    </div>
  `,
  styles: [`
    .container {
      padding: 24px;
    }

    h1 {
      margin-bottom: 24px;
      color: #333;
      font-weight: 300;
    }

    .tab-content {
      padding: 24px;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .table-header h2 {
      margin: 0;
      color: #666;
      font-weight: 400;
    }

    .table-container {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
    }

    table {
      background: white;
    }

    .mat-mdc-header-cell {
      background-color: #f5f5f5;
      font-weight: 500;
      color: #333;
    }

    .mat-mdc-row:hover {
      background-color: #f9f9f9;
    }

    mat-chip {
      font-size: 12px;
      min-height: 24px;
    }

    @media (max-width: 768px) {
      .container {
        padding: 16px;
      }

      .table-header {
        flex-direction: column;
        align-items: stretch;
        gap: 16px;
      }

      .table-container {
        overflow-x: auto;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  // inquiries: Inquiry[] = [];
inquiries: Inquiry[] = [
    { inquiryNumber: '5000023745', date: '2024-01-15', status: 'Open', amount: 5000, description: 'Steel rods supply' },
    { inquiryNumber: '5000089120', date: '2024-02-10', status: 'Closed', amount: 3200, description: 'Cement order' },
    { inquiryNumber: '5000018563', date: '2024-03-05', status: 'Open', amount: 4500, description: 'Paint materials' },
    { inquiryNumber: '5000047291', date: '2024-04-12', status: 'Pending', amount: 2750, description: 'Bricks order' },
    { inquiryNumber: '5000076318', date: '2024-05-20', status: 'Open', amount: 3900, description: 'Electrical wires' },
    { inquiryNumber: '5000034927', date: '2024-06-08', status: 'Closed', amount: 6100, description: 'Steel plates' },
    { inquiryNumber: '5000098514', date: '2024-07-15', status: 'Pending', amount: 4800, description: 'Wooden planks' },
    { inquiryNumber: '5000029478', date: '2024-08-02', status: 'Open', amount: 5200, description: 'Glass panels' },
    { inquiryNumber: '5000063145', date: '2024-09-11', status: 'Closed', amount: 3000, description: 'Ceramic tiles' },
    { inquiryNumber: '5000084271', date: '2024-10-03', status: 'Pending', amount: 7100, description: 'Roof sheets' },
    { inquiryNumber: '5000059723', date: '2024-10-25', status: 'Open', amount: 2500, description: 'PVC pipes' },
    { inquiryNumber: '5000016459', date: '2024-11-14', status: 'Closed', amount: 4200, description: 'Metal frames' },
    { inquiryNumber: '5000043812', date: '2024-11-30', status: 'Pending', amount: 2800, description: 'Plastic tanks' },
    { inquiryNumber: '5000078945', date: '2024-12-08', status: 'Open', amount: 6400, description: 'Aluminium doors' },
    { inquiryNumber: '5000092376', date: '2024-12-22', status: 'Closed', amount: 3500, description: 'Granite slabs' }
  ];

  salesOrders: SalesOrder[] = [
    { orderNumber: '4000075921', date: '2024-01-20', status: 'Confirmed', amount: 7500, deliveryDate: '2024-02-05', description: 'Steel beams' },
    { orderNumber: '4000028476', date: '2024-02-14', status: 'Pending', amount: 4200, deliveryDate: '2024-03-01', description: 'Cement blocks' },
    { orderNumber: '4000091634', date: '2024-03-22', status: 'Shipped', amount: 5600, deliveryDate: '2024-04-08', description: 'Wood panels' },
    { orderNumber: '4000057319', date: '2024-04-05', status: 'Confirmed', amount: 3100, deliveryDate: '2024-04-20', description: 'Tiles order' },
    { orderNumber: '4000084527', date: '2024-05-11', status: 'Pending', amount: 8900, deliveryDate: '2024-05-28', description: 'Glass panels' },
    { orderNumber: '4000019675', date: '2024-06-18', status: 'Shipped', amount: 2700, deliveryDate: '2024-07-04', description: 'PVC fittings' },
    { orderNumber: '4000063894', date: '2024-07-29', status: 'Confirmed', amount: 6500, deliveryDate: '2024-08-12', description: 'Paint supplies' },
    { orderNumber: '4000095720', date: '2024-08-17', status: 'Pending', amount: 3200, deliveryDate: '2024-09-01', description: 'Bricks bulk' },
    { orderNumber: '4000038152', date: '2024-09-07', status: 'Shipped', amount: 4800, deliveryDate: '2024-09-22', description: 'Metal rods' },
    { orderNumber: '4000089461', date: '2024-10-15', status: 'Confirmed', amount: 5900, deliveryDate: '2024-11-01', description: 'Roof tiles' }
  ];

  deliveries: Delivery[] = [
    { deliveryNumber: '8000054921', date: '2024-01-28', status: 'Delivered', orderNumber: '4000075921', trackingNumber: 'TRK1001', items: [{ material: 'Steel beams', quantity: 50, description: 'High strength steel', unit: 'pcs' }] },
    { deliveryNumber: '8000097315', date: '2024-02-18', status: 'Delivered', orderNumber: '4000028476', trackingNumber: 'TRK1002', items: [{ material: 'Cement blocks', quantity: 200, description: 'Grade A cement', unit: 'blocks' }] },
    { deliveryNumber: '8000028647', date: '2024-03-28', status: 'In Transit', orderNumber: '4000091634', trackingNumber: 'TRK1003', items: [{ material: 'Wood panels', quantity: 75, description: 'Polished wood', unit: 'pcs' }] },
    { deliveryNumber: '8000074193', date: '2024-04-10', status: 'Delivered', orderNumber: '4000057319', trackingNumber: 'TRK1004', items: [{ material: 'Tiles', quantity: 500, description: 'Ceramic tiles', unit: 'pcs' }] },
    { deliveryNumber: '8000019582', date: '2024-05-20', status: 'Delivered', orderNumber: '4000084527', trackingNumber: 'TRK1005', items: [{ material: 'Glass panels', quantity: 60, description: 'Tempered glass', unit: 'pcs' }] },
    { deliveryNumber: '8000086724', date: '2024-06-25', status: 'In Transit', orderNumber: '4000019675', trackingNumber: 'TRK1006', items: [{ material: 'PVC fittings', quantity: 120, description: 'Pipe connectors', unit: 'pcs' }] },
    { deliveryNumber: '8000035719', date: '2024-07-30', status: 'Delivered', orderNumber: '4000063894', trackingNumber: 'TRK1007', items: [{ material: 'Paint supplies', quantity: 40, description: 'Assorted paints', unit: 'cans' }] },
    { deliveryNumber: '8000098462', date: '2024-08-25', status: 'Delivered', orderNumber: '4000095720', trackingNumber: 'TRK1008', items: [{ material: 'Bricks', quantity: 800, description: 'Clay bricks', unit: 'pcs' }] },
    { deliveryNumber: '8000047295', date: '2024-09-12', status: 'In Transit', orderNumber: '4000038152', trackingNumber: 'TRK1009', items: [{ material: 'Metal rods', quantity: 100, description: 'Iron rods', unit: 'pcs' }] },
    { deliveryNumber: '8000061384', date: '2024-10-20', status: 'Delivered', orderNumber: '4000089461', trackingNumber: 'TRK1010', items: [{ material: 'Roof tiles', quantity: 300, description: 'Clay roof tiles', unit: 'pcs' }] },
    { deliveryNumber: '8000029471', date: '2024-11-08', status: 'Delivered', orderNumber: '4000075921', trackingNumber: 'TRK1011', items: [{ material: 'Steel beams', quantity: 30, description: 'Lightweight steel', unit: 'pcs' }] },
    { deliveryNumber: '8000083156', date: '2024-12-18', status: 'In Transit', orderNumber: '4000028476', trackingNumber: 'TRK1012', items: [{ material: 'Cement blocks', quantity: 150, description: 'High quality cement', unit: 'blocks' }] }
  ];

  
  // salesOrders: SalesOrder[] = [];
  // deliveries: Delivery[] = [];

  inquiryColumns = ['inquiryNumber', 'date', 'status', 'amount', 'description'];
  orderColumns = ['orderNumber', 'date', 'status', 'amount', 'deliveryDate', 'description'];
  deliveryColumns = ['deliveryNumber', 'date', 'status', 'orderNumber', 'trackingNumber', 'items'];

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    // this.loadData();
  }

  loadData(): void {
    this.customerService.getInquiries().subscribe(data => this.inquiries = data);
    this.customerService.getSalesOrders().subscribe(data => this.salesOrders = data);
    this.customerService.getDeliveries().subscribe(data => this.deliveries = data);
  }

  applyFilter(event: Event, table: string): void {
    const filterValue = (event.target as HTMLInputElement).value;
    // Implement filtering logic here
    console.log(`Filter ${table}:`, filterValue);
  }

  getStatusColor(status: string): string {
    switch (status.toLowerCase()) {
      case 'open':
      case 'confirmed':
      case 'delivered':
        return 'primary';
      case 'in progress':
      case 'processing':
      case 'in transit':
        return 'accent';
      case 'closed':
      case 'shipped':
        return 'primary';
      default:
        return '';
    }
  }
  
}
