import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewBookInfo } from './preview-book-info';

describe('PreviewBookInfo', () => {
  let component: PreviewBookInfo;
  let fixture: ComponentFixture<PreviewBookInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreviewBookInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreviewBookInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
