import { Directive, ElementRef, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
  standalone: true,
  selector: '[appHighlightOverdue]'
})
export class HighlightOverdueDirective implements OnChanges {

  @Input('appHighlightOverdue') dueDate: Date | null = null;

  constructor(private el: ElementRef) {}

  ngOnChanges(changes: SimpleChanges) {
    if ('dueDate' in changes) {
      this.highlightOverdue();
    }
  }

  private highlightOverdue() {
    const currentDate = new Date();
    if (this.dueDate && this.dueDate < currentDate) {
      this.el.nativeElement.style.backgroundColor = 'red'; // Example: Apply red background for overdue tasks
      this.el.nativeElement.style.color = 'white'; // Example: Apply white text color for overdue tasks
    } else {
      this.el.nativeElement.style.backgroundColor = ''; // Reset background color
      this.el.nativeElement.style.color = ''; // Reset text color
    }
  }
}
