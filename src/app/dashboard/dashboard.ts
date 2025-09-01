import { Component } from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-dashboard',
  imports: [
    CommonModule,
    ChartModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  data: any;
  options: any;

  lineData: any;
  lineOptions: any;

  activityData: any;
  activityOptions: any;

  invoiceForm!: FormGroup;
  invoices: any[] = [];
  showModal = false;
  editingIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.invoiceForm = this.fb.group({
      invoiceNo: ['', Validators.required],
      customer: ['', Validators.required],
      date: ['', Validators.required],
      amount: [null, [Validators.required, Validators.min(0)]],
      productId: [''],
      status: ['Paid'],
    });
  }

  ngOnInit() {
    this.initChart();
    this.initLineChart();
    this.initActivityChart();
  }

  openNew(): void {
    this.editingIndex = null;
    this.invoiceForm.reset({ status: 'Paid' });
    this.showModal = true;
  }

  editInvoice(index: number): void {
    this.editingIndex = index;
    this.invoiceForm.patchValue(this.invoices[index]);
    this.showModal = true;
  }

  saveInvoice(): void {
    if (this.invoiceForm.invalid) {
      this.invoiceForm.markAllAsTouched();
      return;
    }

    const payload = { ...this.invoiceForm.value };

    if (this.editingIndex !== null) {
      // update existing
      this.invoices[this.editingIndex] = payload;
    } else {
      // add new to top
      this.invoices.unshift(payload);
    }

    this.closeModal();
  }

  deleteInvoice(index: number): void {
    if (confirm('Are you sure you want to delete this invoice?')) {
      this.invoices.splice(index, 1);
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.editingIndex = null;
    this.invoiceForm.reset({ status: 'Paid' });
  }

  initChart() {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = '#333';
    const textColorSecondary = '#666';

    this.data = {
      labels: ['Sun', 'Mon', 'Tues', 'Wed', 'Thur', 'Fri', 'Sat'],
      datasets: [
        {
          type: 'bar',
          label: '',
          backgroundColor: '#00bcd4',
          borderRadius: {
            topLeft: 10,
            topRight: 10,
            bottomLeft: 10,
            bottomRight: 10,
          },
          data: [5000, 10000, 7000, 12000, 15000, 8000, 11000],
        },
      ],
    };

    this.options = {
      maintainAspectRatio: false,
      aspectRatio: 1.6,
      plugins: {
        tooltip: { mode: 'index', intersect: false },
        legend: { labels: { color: textColor } },
      },
      scales: {
        x: {
          stacked: true,
          ticks: { color: textColorSecondary },
          grid: { display: false },
        },
        y: {
          stacked: true,
          ticks: {
            color: textColorSecondary,
            stepSize: 5000,
            callback: function (value: number) {
              return value / 1000 + 'k';
            },
          },
          grid: { display: false },
          beginAtZero: true,
          max: 15000,
        },
      },
    };
  }

  initLineChart() {
    const textColor = '#333';
    const textColorSecondary = '#666';

    this.lineData = {
      labels: ['1', '5', '10', '15', '20', '25', '30'],
      datasets: [
        {
          type: 'line',
          label: '',
          data: [4000, 7000, 6000, 9000, 12000, 8000, 11000],
          fill: false,
          borderColor: '#ff9800',
          tension: 0.4,
          borderWidth: 2,
          pointBackgroundColor: '#ff9800',
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    };

    this.lineOptions = {
      maintainAspectRatio: false,
      aspectRatio: 1.6,
      plugins: {
        tooltip: { mode: 'index', intersect: false, callbacks: { label: () => '' } },
        legend: { display: false },
      },
      scales: {
        x: { ticks: { color: textColorSecondary }, grid: { display: false } },
        y: {
          ticks: {
            color: textColorSecondary,
            stepSize: 5000,
            callback: (value: number) => value / 1000 + 'k',
          },
          grid: { display: false },
          beginAtZero: true,
          max: 15000,
        },
      },
    };
  }

  initActivityChart() {
    const textColor = '#fff';

    this.activityData = {
      labels: ['Transactions', 'Payouts', 'Sales', 'Reports'],
      datasets: [
        {
          data: [452, 412, 715, 128],
          backgroundColor: ['#6366f1', '#fb923c', '#3b82f6', '#f97316'],
          hoverBackgroundColor: ['#6366f1', '#fb923c', '#3b82f6', '#f97316'],
          borderWidth: 0,
        },
      ],
    };

    this.activityOptions = {
      cutout: '70%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: function (context: any) {
              return context.label + ': ' + context.parsed;
            },
          },
        },
      },
    };
  }
}
