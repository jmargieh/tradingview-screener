import { BaseScreener } from './BaseScreener.js';
import { StockField } from '../fields/StockField.js';
import { BaseField } from '../fields/BaseField.js';
import { Market, type MarketValue } from '../enums/Market.js';
import type { QueryPayload, StockQueryPayload } from '../types/index.js';

/**
 * Stock screener for querying stock market data
 */
export class StockScreener extends BaseScreener {
  protected fieldType = BaseField;
  protected get url() {
	if(this.markets.length === 1) {
      return `https://scanner.tradingview.com/${this.markets[0]}/scan`
	} else {
      return 'https://scanner.tradingview.com/global/scan'
	}
  };
  protected markets:MarketValue[] = [Market.AMERICA]

  protected defaultFields: BaseField[] = [
    StockField.NAME,
    StockField.PRICE,
    StockField.CHANGE,
    StockField.CHANGE_PERCENT,
    StockField.VOLUME,
    StockField.MARKET_CAPITALIZATION,
  ];

  constructor() {
    super();
    // Set default sort
    this.sortBy(StockField.MARKET_CAPITALIZATION, false);
  }

  /**
   * Select all available stock fields
   */
  override selectAll(): this {
    this.specificFields = Object.values(StockField);
    return this;
  }

  setMarkets(...markets:MarketValue[]) {
	this.markets = markets;
  }

  protected override buildPayload(columns: string[]): StockQueryPayload {
    return {
      ...(super.buildPayload(columns)),
	  markets:this.markets
    };
  }
}
