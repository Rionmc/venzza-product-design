Package colour, selection and price-on-request states for `.vzpkg` and `.vzmx`.

**Classes used:** `.vzpkg--tone`, `.vzpkg.is-selected`, `.vzpkg-price .p.on-request`, `.vzmx-pk`, `.vzmx .is-selected`

### Usage
- Set `style="--pk:var(--pkg-sky)"` on the card or Compare header. Colours are assigned in package order: sand, sky, violet, rose, teal, slate.
- **Selected:** a lime border (`--lime-700` in light for contrast, `--cta-default` in dark) and `--ring-selected`. Add `.is-selected` to the card, and to the column’s header and cells in Compare. Only one package is selected at a time.
- **Price on request:** add `.on-request` to the price and replace the payment line with “Ask the creator for pricing”.
- Package colour is identity only. Status, availability warnings and prices never take it.
