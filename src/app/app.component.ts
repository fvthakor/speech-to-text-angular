import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SpeechRecognitionService, firstAlternative } from '@ng-web-apis/speech';
import { FormsModule } from '@angular/forms';
import { DocumentDiffComponent } from './document-diff/document-diff.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule, DocumentDiffComponent ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  providers: [SpeechRecognitionService]
})
export class AppComponent {
  text = 'Hello from Angular 17!';
  heard = '';

  constructor(private recognition$: SpeechRecognitionService) {}

  startListening() {
    this.recognition$
    .pipe(firstAlternative())
    .subscribe(alt => {
      this.heard = alt.transcript;
      this.text = alt.transcript;
      console.log('Confidence:', alt.confidence);
    });
  }
}
