import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { LinkBtnComponent } from './link-btn.component';

describe('LinkBtnComponent', () => {
  let component: LinkBtnComponent;
  let fixture: ComponentFixture<LinkBtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [LinkBtnComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LinkBtnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
