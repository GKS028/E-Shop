import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { ShortHeaderComponent } from './sort-header.component';

describe('ShortHeaderComponent', () => {
  let component: ShortHeaderComponent;
  let fixture: ComponentFixture<ShortHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShortHeaderComponent],
      imports: [CommonModule, NoopAnimationsModule, MatFormFieldModule, MatSelectModule]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ShortHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
