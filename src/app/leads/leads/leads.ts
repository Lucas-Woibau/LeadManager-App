import { Component, OnInit } from '@angular/core';
import { LeadsService, ILead } from '../leads.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-leads',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './leads.html',
  styleUrls: ['./leads.css'],
})
export class LeadsComponent implements OnInit {
  leads: ILead[] = [];
  acceptedLeads: ILead[] = [];
  loading = true;
  activeTab: 'invited' | 'accepted' = 'invited';
  message: string | null = null;

  constructor(private leadsService: LeadsService) {}

  ngOnInit(): void {
    this.loadLeads();
  }

  loadLeads() {
    this.loading = true;
    this.leadsService.getAll().subscribe({
      next: (res) => {
        if (res.data && Array.isArray(res.data)) {
          this.leads = res.data.filter((l) => l.status === 0);
          this.acceptedLeads = res.data.filter((l) => l.status === 1);
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading leads:', err);
        this.loading = false;
      },
    });
  }

  accept(lead: ILead) {
    this.leadsService.accept(lead.id).subscribe({
      next: () => {
        this.loadLeads();
        this.message = `Lead "${lead.fullName}" accepted! Email notification sent to vendas@test.com.`;
        this.clearMessageAfterDelay();
      },
      error: (err) => console.error('Error accepting lead:', err),
    });
  }

  decline(lead: ILead) {
    this.leadsService.decline(lead.id).subscribe({
      next: () => {
        this.loadLeads();
        this.message = `Lead "${lead.fullName}" declined.`;
        this.clearMessageAfterDelay();
      },
      error: (err) => console.error('Error declining lead:', err),
    });
  }

  private clearMessageAfterDelay() {
    setTimeout(() => (this.message = null), 5000);
  }

  selectTab(tab: 'invited' | 'accepted') {
    this.activeTab = tab;
  }
}
