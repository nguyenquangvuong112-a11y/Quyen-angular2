import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Authadd } from './authadd';

describe('Authadd', () => {
  let component: Authadd;
  let fixture: ComponentFixture<Authadd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Authadd],
    }).compileComponents();

    fixture = TestBed.createComponent(Authadd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
