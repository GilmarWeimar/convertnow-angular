import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CurrencyService } from './services/currency.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'ConvertNow';

  amount = 1;
  fromCurrency = 'USD';
  toCurrency = 'BRL';

  result: number | null = null;
  rate: number | null = null;
  loading = false;
  error = '';

  currencies = ['BRL', 'USD', 'EUR', 'GBP', 'ARS', 'JPY'];

  constructor(private currencyService: CurrencyService) {}

  convert(): void {
    this.loading = true;
    this.error = '';
    this.result = null;

    this.currencyService.getRates(this.fromCurrency).subscribe({
      next: (data) => {
        const rate = data.rates[this.toCurrency];

        if (!rate) {
          this.error = 'Não foi possível encontrar a moeda selecionada.';
          this.loading = false;
          return;
        }

        this.rate = rate;
        this.result = this.amount * rate;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erro ao consultar a API de câmbio.';
        this.loading = false;
      }
    });
  }
}