import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  let fixture: ComponentFixture<CounterComponent>;
  let component: CounterComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent], // standalone component — import it directly, no NgModule
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // runs ngOnInit / initial render
  });

  it('should create with count starting at 0', () => {
    expect(component).toBeTruthy();
    expect(component.count).toBe(0);
  });

  it('increment() should add the current step to count', () => {
    component.step = 5;
    component.increment();
    expect(component.count).toBe(5);
  });

  it('decrement() should subtract the current step from count', () => {
    component.step = 1;
    component.decrement();
    expect(component.count).toBe(-1);
  });

  it('reset() should return count to 0', () => {
    component.count = 42;
    component.reset();
    expect(component.count).toBe(0);
  });

  it('clicking the increment button in the DOM should update the rendered count', () => {
    const incrementBtn = fixture.debugElement.query(By.css('.btn.primary'));

    incrementBtn.triggerEventHandler('click');
    fixture.detectChanges();

    const countEl = fixture.debugElement.query(By.css('.count'));
    expect(countEl.nativeElement.textContent.trim()).toBe('1');
  });

  it('typing in the text input should update liveText via the (input) handler', () => {
    const input: HTMLInputElement = fixture.debugElement.query(By.css('.text-input')).nativeElement;

    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.liveText).toBe('hello');
    expect(fixture.nativeElement.textContent).toContain('You typed: hello');
  });
});
