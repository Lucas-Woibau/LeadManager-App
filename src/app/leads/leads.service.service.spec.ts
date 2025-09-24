/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { Leads.serviceService } from './leads.service.service';

describe('Service: Leads.service', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [Leads.serviceService]
    });
  });

  it('should ...', inject([Leads.serviceService], (service: Leads.serviceService) => {
    expect(service).toBeTruthy();
  }));
});
