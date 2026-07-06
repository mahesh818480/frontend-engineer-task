import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegistrationService {

  private basicInfo = new BehaviorSubject<any>(null);
  basicInfo$ = this.basicInfo.asObservable();

  private qualification = new BehaviorSubject<any>(null);
  qualification$ = this.qualification.asObservable();

  private profile = new BehaviorSubject<any>(null);
  profile$ = this.profile.asObservable();
  saveBasicInfo(data: any) {
    this.basicInfo.next(data);
  }

  getBasicInfo() {
    return this.basicInfo.value;
  }

  saveQualification(data: any) {
    this.qualification.next(data);
  }

  getQualification() {
    return this.qualification.value;
  }
  saveProfile(data: any) {
    this.profile.next(data);
  }
  getProfile() {
    return this.profile.value;

  }

}
