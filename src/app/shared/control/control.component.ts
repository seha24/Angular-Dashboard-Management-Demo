import {
  AfterContentInit,
  afterNextRender,
  afterRender,
  Component,
  contentChild,
  //ContentChild,
  ElementRef,
  HostBinding,
  HostListener,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,

  host: {
    class: 'control',
  },
})
export class ControlComponent implements AfterContentInit {
  // @HostBinding('class') className = 'control';

  private el = inject(ElementRef);

  // @ContentChild('input') private control?: ElementRef<
  //   HTMLInputElement | HTMLTextAreaElement
  // >;

  private control =
    contentChild<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');

  constructor() {
    afterRender(() => {
      console.log('afterRender');
    });

    afterNextRender(() => {
      console.log('afterNextRender');
    });
  }

  ngAfterContentInit() {}

  @HostListener('click')
  onClick() {
    console.log('clicked!');
    console.log(this.el);
    // console.log(this.control);
    console.log(this.control());
  }

  label = input.required<string>();
}
