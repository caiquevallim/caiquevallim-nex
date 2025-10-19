import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, signal, computed, HostListener, ElementRef, OnChanges, SimpleChanges, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface AutocompleteOption {
  value: any;
  label: string;
  logoUrl?: string;
}

@Component({
  selector: 'app-autocomplete-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './autocomplete-dropdown.html',
  styleUrl: './autocomplete-dropdown.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => AutocompleteDropdownComponent),
    multi: true
  }]
})
export class AutocompleteDropdownComponent implements OnChanges, ControlValueAccessor {
  @Input() options: AutocompleteOption[] = [];
  @Input() placeholder = 'Search';
  @Input() selected?: AutocompleteOption | null;
  @Output() select = new EventEmitter<AutocompleteOption>();

  query = signal<string>('');
  open = signal<boolean>(false);
  disabled = signal<boolean>(false);
  private selectedValue: any = null;

  filtered = computed(() => {
    const q = this.query().toLowerCase();
    if (!q) return this.options;
    return this.options.filter(o => o.label.toLowerCase().includes(q));
  });

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  onSelect(option: AutocompleteOption) {
    this.select.emit(option);
    this.open.set(false);
    this.query.set(option.label);
    this.selectedValue = option.value;
    this.onChange(this.selectedValue);
    this.onTouched();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selected'] && this.selected) {
      this.query.set(this.selected.label);
    }
  }

  onInput(ev: Event) {
    const val = (ev.target as HTMLInputElement)?.value ?? '';
    this.query.set(val);
    this.open.set(true);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(ev: MouseEvent) {
    const el = this.host.nativeElement;
    if (!el.contains(ev.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.open.set(false);
  }

  // CVA
  onChange: (val: any) => void = () => {};
  onTouched: () => void = () => {};
  writeValue(obj: any): void {
    this.selectedValue = obj;
    const match = this.options.find(o => o.value === obj);
    if (match) this.query.set(match.label);
    else if (!obj) this.query.set('');
  }
  registerOnChange(fn: (val: any) => void): void { this.onChange = fn; }
  registerOnTouched(fn: () => void): void { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean): void { this.disabled.set(isDisabled); }
}


