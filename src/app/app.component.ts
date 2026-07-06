import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatStepperModule } from '@angular/material/stepper';
import { ProfileComponent } from "./components/profile/profile.component";
import { QualificationComponent } from "./components/qualification/qualification.component";
import { BasicInfoComponent } from "./components/basic-info/basic-info.component";
import { ProgressBarComponent } from './components/progress-bar/progress-bar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatStepperModule, ProfileComponent, ProgressBarComponent, QualificationComponent, BasicInfoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  currentStep = 1;

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  previousStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }
  goNext() {
    this.currentStep++;
  }
  goPrevious() {
    console.log("goPrevious called");
    this.currentStep--;

  }
}
