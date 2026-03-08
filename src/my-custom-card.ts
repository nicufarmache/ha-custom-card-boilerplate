import { LitElement, css, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

@customElement('my-custom-card')
export class MyCustomCard extends LitElement {
  @property({ type: Number })
  count = 0;

  set hass(hass: any) {
    console.log(hass)
  }

  setConfig(config: any) {
    console.log(config)
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return {
      rows: 1,
      columns: 6,
      min_columns: 6,
      // max_columns: 12,
      min_rows: 1,
      // max_rows: 3,
    };
  }

  render() {
    return html`
    <ha-card id="container">
      <button @click=${this._onClick} part="button">
        count set to ${this.count}
      </button>
    </ha-card>
    `
  }

  private _onClick() {
    this.count++
  }

  static styles = css`
    :host {
      display: flex;
      height: 100%;
    }
    #container {
      display: flex;
      flex: 1;
      height: 57px;
      padding: 10px;
      background-color: var(--ha-card-background, var(--card-background-color, #fff));
    }
    button {
      flex: 1;
      border-radius: 8px;
      border: 1px solid transparent;
      padding: 0.6em 1.2em;
      font-size: 1em;
      font-weight: 500;
      font-family: inherit;
      cursor: pointer;
      background-color: #77777777
    }
  `
}

declare global {
  interface HTMLElementTagNameMap {
    'my-custom-card': MyCustomCard
  }
}
