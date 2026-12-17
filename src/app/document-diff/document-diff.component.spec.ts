import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocumentDiffComponent } from './document-diff.component';

describe('DocumentDiffComponent', () => {
  let component: DocumentDiffComponent;
  let fixture: ComponentFixture<DocumentDiffComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocumentDiffComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocumentDiffComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
