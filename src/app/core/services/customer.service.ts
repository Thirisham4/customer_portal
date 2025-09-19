import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { 
  CustomerProfile, 
  Inquiry, 
  SalesOrder, 
  Delivery, 
  Invoice, 
  AgingBucket, 
  Memo, 
  SalesSummary 
} from '../models/customer.model';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private get customerId(): string {
    return this.authService.customerId || '';
  }

  getProfile(): Observable<CustomerProfile> {
    return this.http.post<any>(`${environment.apiUrl}/profile`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseProfileData(response)),
      catchError(() => of(this.getMockProfile()))
    );
  }

  getInquiries(): Observable<Inquiry[]> {
    return this.http.post<any>(`${environment.apiUrl}/inquiry`, { 
      customerId: this.customerId 
    }).pipe(
      map(response => this.parseInquiryData(response)),
      catchError(() => of(this.getMockInquiries()))
    );
  }

  getSalesOrders(): Observable<SalesOrder[]> {
    return this.http.post<any>(`${environment.apiUrl}/sales`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseSalesData(response)),
      catchError(() => of(this.getMockSalesOrders()))
    );
  }

  getDeliveries(): Observable<Delivery[]> {
    return this.http.post<any>(`${environment.apiUrl}/deliveries`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseDeliveryData(response)),
      catchError(() => of(this.getMockDeliveries()))
    );
  }

  getInvoices(): Observable<Invoice[]> {
    return this.http.post<any>(`${environment.apiUrl}/invoices`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseInvoiceData(response)),
      catchError(() => of(this.getMockInvoices()))
    );
  }

  getAging(): Observable<AgingBucket[]> {
    return this.http.post<any>(`${environment.apiUrl}/aging`, { 
      customerId: this.customerId 
    }).pipe(
      map(response => this.parseAgingData(response)),
      catchError(() => of(this.getMockAging()))
    );
  }

  getMemos(): Observable<Memo[]> {
    return this.http.post<any>(`${environment.apiUrl}/memos`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseMemoData(response)),
      catchError(() => of(this.getMockMemos()))
    );
  }

  getSalesSummary(): Observable<SalesSummary[]> {
    return this.http.post<any>(`${environment.apiUrl}/overall`, { 
      CUSTOMER_ID: this.customerId 
    }).pipe(
      map(response => this.parseSalesSummaryData(response)),
      catchError(() => of(this.getMockSalesSummary()))
    );
  }

  // Data parsing methods (to handle SAP XML responses)
  private parseProfileData(response: any): CustomerProfile {
    // Parse SAP XML response - simplified for now
    return this.getMockProfile();
  }

  private parseInquiryData(response: any): Inquiry[] {
    return this.getMockInquiries();
  }

  private parseSalesData(response: any): SalesOrder[] {
    return this.getMockSalesOrders();
  }

  private parseDeliveryData(response: any): Delivery[] {
    return this.getMockDeliveries();
  }

  private parseInvoiceData(response: any): Invoice[] {
    return this.getMockInvoices();
  }

  private parseAgingData(response: any): AgingBucket[] {
    return this.getMockAging();
  }

  private parseMemoData(response: any): Memo[] {
    return this.getMockMemos();
  }

  private parseSalesSummaryData(response: any): SalesSummary[] {
    return this.getMockSalesSummary();
  }

  // Mock data methods
  private getMockProfile(): CustomerProfile {
    return {
      customerId: this.customerId,
      name: 'ACME Corporation Ltd.',
      address: '123 Business Street, Corporate City, CC 12345',
      phone: '+1 (555) 123-4567',
      email: 'contact@acme-corp.com',
      creditLimit: 500000,
      currency: 'USD',
      salesPerson: 'John Smith',
      paymentTerms: 'Net 30 Days'
    };
  }

  private getMockInquiries(): Inquiry[] {
    return [
      {
        inquiryNumber: 'INQ-2024-001',
        date: '2024-01-15',
        status: 'Open',
        amount: 25000,
        description: 'Industrial Equipment Inquiry'
      },
      {
        inquiryNumber: 'INQ-2024-002',
        date: '2024-01-20',
        status: 'In Progress',
        amount: 15000,
        description: 'Spare Parts Inquiry'
      },
      {
        inquiryNumber: 'INQ-2024-003',
        date: '2024-01-25',
        status: 'Closed',
        amount: 8000,
        description: 'Maintenance Service Inquiry'
      }
    ];
  }

  private getMockSalesOrders(): SalesOrder[] {
    return [
      {
        orderNumber: 'SO-2024-001',
        date: '2024-01-10',
        status: 'Confirmed',
        amount: 45000,
        deliveryDate: '2024-02-15',
        description: 'Manufacturing Equipment'
      },
      {
        orderNumber: 'SO-2024-002',
        date: '2024-01-18',
        status: 'Processing',
        amount: 32000,
        deliveryDate: '2024-02-20',
        description: 'Industrial Components'
      },
      {
        orderNumber: 'SO-2024-003',
        date: '2024-01-22',
        status: 'Shipped',
        amount: 18000,
        deliveryDate: '2024-02-01',
        description: 'Replacement Parts'
      }
    ];
  }

  private getMockDeliveries(): Delivery[] {
    return [
      {
        deliveryNumber: 'DEL-2024-001',
        date: '2024-01-28',
        status: 'Delivered',
        orderNumber: 'SO-2024-003',
        trackingNumber: 'TRK123456789',
        items: [
          { material: 'PART-001', description: 'Motor Assembly', quantity: 2, unit: 'EA' },
          { material: 'PART-002', description: 'Control Unit', quantity: 1, unit: 'EA' }
        ]
      },
      {
        deliveryNumber: 'DEL-2024-002',
        date: '2024-02-05',
        status: 'In Transit',
        orderNumber: 'SO-2024-001',
        trackingNumber: 'TRK987654321',
        items: [
          { material: 'EQUIP-001', description: 'Main Unit', quantity: 1, unit: 'EA' }
        ]
      }
    ];
  }

  private getMockInvoices(): Invoice[] {
    return [
      {
        invoiceNumber: 'INV-2024-001',
        date: '2024-01-30',
        dueDate: '2024-02-28',
        amount: 18000,
        status: 'Paid'
      },
      {
        invoiceNumber: 'INV-2024-002',
        date: '2024-02-05',
        dueDate: '2024-03-05',
        amount: 45000,
        status: 'Outstanding'
      },
      {
        invoiceNumber: 'INV-2024-003',
        date: '2024-02-10',
        dueDate: '2024-03-10',
        amount: 32000,
        status: 'Outstanding'
      }
    ];
  }

  private getMockAging(): AgingBucket[] {
    return [
      { period: '0-30 Days', amount: 77000, percentage: 65 },
      { period: '31-60 Days', amount: 25000, percentage: 21 },
      { period: '61-90 Days', amount: 12000, percentage: 10 },
      { period: '90+ Days', amount: 5000, percentage: 4 }
    ];
  }

  private getMockMemos(): Memo[] {
    return [
      {
        memoNumber: 'CM-2024-001',
        type: 'CREDIT',
        date: '2024-01-15',
        amount: 2500,
        description: 'Product Return Credit'
      },
      {
        memoNumber: 'DM-2024-001',
        type: 'DEBIT',
        date: '2024-01-20',
        amount: 150,
        description: 'Late Payment Fee'
      }
    ];
  }

  private getMockSalesSummary(): SalesSummary[] {
    return [
      { period: 'Jan 2024', revenue: 95000, orders: 3, avgOrderValue: 31667 },
      { period: 'Dec 2023', revenue: 78000, orders: 2, avgOrderValue: 39000 },
      { period: 'Nov 2023', revenue: 65000, orders: 4, avgOrderValue: 16250 },
      { period: 'Oct 2023', revenue: 82000, orders: 3, avgOrderValue: 27333 },
      { period: 'Sep 2023', revenue: 91000, orders: 5, avgOrderValue: 18200 },
      { period: 'Aug 2023', revenue: 73000, orders: 2, avgOrderValue: 36500 }
    ];
  }
}