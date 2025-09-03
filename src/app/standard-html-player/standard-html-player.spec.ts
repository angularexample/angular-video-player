import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StandardHtmlPlayer } from './standard-html-player';

describe('StandardHtmlPlayer', () => {
  let component: StandardHtmlPlayer;
  let fixture: ComponentFixture<StandardHtmlPlayer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StandardHtmlPlayer]
    })
      .compileComponents();

    fixture = TestBed.createComponent(StandardHtmlPlayer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
