A deal thread: offers and counter-offers on one package, and the responses.

**Classes used:** `.vzdeal`, `.vzdeal-offer`, `.is-turn`, `.vzdeal-who`, `.vzdeal-pk`, `.vzdeal-price`, `.vzdeal-note`, `.vzdeal-status`, `.vzdeal-acts`

### Usage
- One card per offer, oldest first. The offer waiting on the viewer gets `.is-turn` (warning tint) and “Your turn” underneath.
- The package dot uses its package colour (`--pk`). A changed price shows the previous one struck through.
- **Responses:** Accept (primary, names the amount), Counter (secondary, opens price, payment terms and a note), Decline (ghost, asks for an optional reason). The person who sent the last offer sees Withdraw instead.
- Budget check: if accepting would go over the campaign budget, say “$X over your $40K” beside Accept.
