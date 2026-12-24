# ShopEase Development Plan

Prepared 24 December 2026, based on the six wireframes and current code in the Nivethitha011/Shop-Ease repository

## Scope and assumptions

ShopEase is an online shopping web app. This plan covers a **frontend-only first version**: products come from local mock data, and sign-in and payment are simulated.

The wireframes use placeholder bars instead of text, so labels and field names below are proposals. Please confirm these:

- Prices are in Indian rupees, and delivery addresses are in India.
- The three checkout steps are Shipping, Payment and Confirmation.
- Guests can browse and use the cart, but must sign in to check out.
- The four header links are Home, Shop, Categories and Deals.

## Technologies

| Need | Choice | Status |
| --- | --- | --- |
| UI and build | React 19, Vite 8, JavaScript | Already in the project |
| Styling | CSS Modules with shared CSS variables | Built into Vite |
| Linting | Oxlint | Already in the project |
| Routing | React Router | To add |
| Shared state | Context with useReducer | Built into React |
| Saved cart and session | localStorage | Built into the browser |
| Data | Local JSON file behind a small service layer | To create |
| Testing | Vitest, React Testing Library | To add |

The service layer means a real backend can later replace the JSON file without rewriting pages.

## Pages

| Page | Route | Purpose | Main features |
| --- | --- | --- | --- |
| Home | / | Introduce the shop and lead to products | Hero banner with call to action, five category tiles, four featured products, view-all button |
| Product listing | /products | Help shoppers find items | Three filter groups (such as category, price, rating), result count, sort menu, product grid, pagination |
| Product detail | /products/:id | Help a shopper decide and buy | Breadcrumb, image gallery, price, rating, variant picker, quantity, add to cart, three tabs (description, specifications, reviews), related products |
| Cart | /cart | Review items before buying | Item rows with quantity and line total, order summary, coupon field, checkout button. Add a remove button, which the wireframe does not show |
| Checkout | /checkout | Collect delivery and payment details | Step indicator, contact, address and payment sections, item list, order summary, place order |
| Sign in | /signin | Identify the shopper | Email, password, forgot-password link, submit button |

### Gaps in the wireframes

- **Order confirmation:** needed as the third checkout step (/order-confirmation).
- **Page not found:** needed for bad links and unknown product IDs.
- **Registration and password reset:** no screens exist. For version one, use a demo account and show the reset link as “coming soon”.
- **Mobile layouts:** not drawn. Plan for a menu button, a filter drawer and single-column pages.
- **Footer:** some pages show four columns and others three. Use one component with a configurable column list.

## Reusable components

| Group | Components | Used on |
| --- | --- | --- |
| Layout | Header (full and minimal), Footer, PageHeading | All pages |
| Basic controls | Button, TextInput, Select, Checkbox, RadioOption, QuantityInput | Forms, filters, cart |
| Products | ProductCard, ProductGrid, CategoryCard, RatingStars, Price | Home, listing, detail |
| Listing | FilterPanel, SortSelect, Pagination, SearchBar | Listing, header |
| Detail | ImageGallery, VariantPicker, Tabs, Breadcrumb | Product detail |
| Cart and checkout | CartItemRow, OrderSummary, CouponForm, StepIndicator, OrderItemList | Cart, checkout |
| Feedback | ErrorMessage, EmptyState, Toast, Loader | All pages |

The minimal header (logo and one icon) appears on Checkout and Sign in. The full header appears elsewhere, with navigation, search, account and cart icons.

## Navigation and user flow

```mermaid
flowchart TD
  Home --> Listing[Product listing]
  Home --> Detail[Product detail]
  Listing --> Detail
  Detail -->|Add to cart| Cart
  Cart --> Check{Signed in?}
  Check -->|No| SignIn[Sign in]
  SignIn --> Checkout
  Check -->|Yes| Checkout
  Checkout --> Done[Order confirmation]
  Done --> Home
```

- The logo returns to Home, and the cart icon opens the cart from any page with the full header.
- Header search opens the listing with the term in the URL.
- A category tile opens the listing with that category selected.
- After signing in, the shopper returns to the page they came from.
- Opening checkout with an empty cart redirects to the cart.

## Functional requirements

1. Search matches product names, ignoring case.
2. Filters, sorting, search and page number work together and are kept in the URL. Changing a filter returns to page 1.
3. Adding the same product and variant again increases its quantity.
4. The cart icon shows the item count, and the cart survives a page refresh.
5. Totals update at once when quantities or coupons change.
6. Out-of-stock products cannot be added.
7. Placing an order shows an order number and empties the cart.
8. Empty results and an empty cart show a message and a way back to shopping.

## Form validation

Show errors beside each field after the shopper leaves it or submits. Keep typed values, and focus the first invalid field.

| Form | Field | Rule |
| --- | --- | --- |
| Sign in | Email | Required, valid email format |
| Sign in | Password | Required, at least 8 characters |
| Product | Variant | Must be selected before adding to cart |
| Product and cart | Quantity | Whole number from 1 to available stock, at most 10 |
| Coupon | Code | Trimmed, case-insensitive, must match an active code |
| Checkout | Email | Required, valid format |
| Checkout | First and last name | Required, 1 to 50 characters |
| Checkout | Street address | Required |
| Checkout | City and state | Required |
| Checkout | PIN code | Required, 6 digits, not starting with 0 |
| Checkout | Card number (demo) | 16 digits |
| Checkout | Expiry (demo) | MM/YY, not in the past |
| Checkout | CVV (demo) | 3 digits |

Payment is a simulation. Label it as such, accept test values only, and never save or send card details. A live shop should use a payment provider’s hosted fields and repeat all checks on a server.

## Folder structure

```text
ShopEase/
  public/
  src/
    assets/
    components/
      common/
      layout/
      product/
      cart/
      checkout/
    pages/
      Home/
      ProductList/
      ProductDetail/
      Cart/
      Checkout/
      SignIn/
      OrderConfirmation/
      NotFound/
    context/
    hooks/
    services/
    data/
    utils/
    routes/
    styles/
    App.jsx
    main.jsx
  tests/
```

## Development and testing order

Test each step before starting the next.

| Step | Build | Done when |
| --- | --- | --- |
| 1. Setup | Remove unused starter code, add routing and testing, create folders | App runs and lint passes |
| 2. Foundation | CSS variables, basic controls, header, footer, empty routes | Every route opens on desktop and mobile widths |
| 3. Data | Mock products, service functions, price formatting | Unit tests pass for data and formatting |
| 4. Home | Hero, categories, featured products | Links reach the right pages |
| 5. Listing | Grid, search, filters, sort, pagination | Combined filters give correct results |
| 6. Detail | Gallery, variants, quantity, tabs, related products | Valid and invalid product IDs both work |
| 7. Cart | Cart state, rows, summary, coupon, saving | Unit tests confirm totals; refresh keeps the cart |
| 8. Sign in | Form, demo session, protected checkout | Shopper returns to checkout after signing in |
| 9. Checkout | Sections, validation, confirmation | Every rule in the table is tested |
| 10. Finish | Responsive fixes, accessibility, error states, README | Full journey passes by keyboard and on a phone; build succeeds |

The main end-to-end test is: search for a product, add it, change the quantity, apply a coupon, sign in, check out and see the confirmation.
