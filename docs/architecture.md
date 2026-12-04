# Mini Online Shop
## Requirements & Architecture Specification

**Version:** 1.0  
**Status:** Approved for MVP Development  
**Frontend:** Angular 21 / TypeScript  
**Backend:** Java / Spring Boot / Gradle  
**API:** REST / JSON  
**Initial Persistence:** In-Memory  
**Target:** Learning MVP with future OKP integration in mind

---

## 1. Project Overview

Mini Online Shop is a web application that allows customers to browse products, manage a shopping cart, register an account, and place orders.

### Core Business Capabilities

1. Product Catalog — Anzeige Artikel
2. Shopping Cart and Order Placement — Bestellung mit Warenkorb
3. Customer Registration — Kundenregistrierung

## 2. Functional Requirements

### FR-01: Product Catalog
- Display available products.
- Display product name, description, price and image.
- Display product availability.
- Retrieve product data from the Backend REST API.

### FR-02: Product Details
- Display detailed information for a selected product.
- Retrieve product details using its identifier.

### FR-03: Shopping Cart
- Create a shopping cart for a guest customer.
- Add products to the cart.
- Change item quantities.
- Remove products.
- Display item subtotals and cart total.
- Persist cart data in the Backend.

### FR-04: Customer Registration
- Register customers using first name, last name, email and password.
- Validate input on both Frontend and Backend.
- Store only a password hash, never a plain-text password.

### FR-05: Guest Checkout
- Allow customers to place orders without registering.
- Collect customer contact information during checkout.
- Preserve a snapshot of relevant customer and product information in the order.

### FR-06: Order Placement
- Create an order from the active cart.
- Recalculate prices on the Backend.
- Validate product availability and quantities.
- Persist the order and its items.
- Return an order identifier and confirmation.

## 3. Business and Architecture Decisions

| Topic | Decision |
|---|---|
| Guest Checkout | Supported |
| Cart Ownership | Backend-managed guest cart |
| Cart Identifier | Random, non-guessable identifier |
| Product Source | Backend REST API |
| Initial Data Source | In-Memory data |
| Database | Deferred; no local database installation |
| Price Calculation | Backend only |
| Frontend State | Angular Signals where appropriate |
| API Style | REST / JSON |
| Architecture | Modular application, initially simple |
| Build Tool | Gradle |
| Source Control | Git / GitHub |

## 4. Initial Architecture

### Frontend — Angular
- Product Catalog
- Product Details
- Shopping Cart
- Customer Registration
- Checkout
- API Services

### Backend — Spring Boot
- Product API
- Cart API
- Customer API
- Order API
- Business Logic
- Validation
- Persistence Abstraction

### Persistence
The first implementation uses in-memory data to avoid requiring a locally installed database. A persistent database can be introduced later without changing the public API contract.

## 5. Initial REST API Contract

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/products | List products |
| GET | /api/products/{id} | Product details |
| POST | /api/carts | Create cart |
| GET | /api/carts/{cartId} | Retrieve cart |
| POST | /api/carts/{cartId}/items | Add cart item |
| PATCH | /api/carts/{cartId}/items/{itemId} | Change quantity |
| DELETE | /api/carts/{cartId}/items/{itemId} | Remove cart item |
| POST | /api/customers | Register customer |
| POST | /api/orders | Place order |

The API contract will be refined with request/response DTOs and HTTP status codes during implementation.

## 6. Initial Domain Model

### Product
- id
- name
- description
- price
- imageUrl
- available

### Cart
- id
- status
- createdAt
- items

### CartItem
- id
- productId
- quantity

### Customer
- id
- firstName
- lastName
- email
- passwordHash

### Order
- id
- customerId (nullable for guest orders)
- orderDate
- status
- customerNameSnapshot
- customerEmailSnapshot
- totalAmount
- items

### OrderItem
- id
- productId
- productNameSnapshot
- quantity
- unitPriceSnapshot
- lineTotal

The order stores snapshots of relevant customer and product data so that historical orders remain meaningful even if customer or product information changes later.

## 7. Non-Functional Requirements

- Maintainable and modular code.
- Server-side validation for all business-critical input.
- No plain-text password storage.
- Backend-controlled price calculation.
- Meaningful error responses.
- Automated tests for important business rules.
- Clear separation between Frontend, Backend and persistence.
- API documentation.
- No direct database access from Angular.

## 8. MVP Exclusions

The following features are outside the first MVP:
- Real payment provider integration.
- Shipping provider integration.
- Advanced inventory management.
- Microservices decomposition.
- Production OpenShift deployment.
- AI-powered product recommendations.

## 9. Acceptance Criteria

The MVP is considered functionally complete when:
1. Products are retrieved from the Backend.
2. Product details can be displayed.
3. A guest can create and manage a cart.
4. Cart data is maintained by the Backend.
5. A customer can register.
6. A guest can place an order.
7. The Backend recalculates and validates order prices.
8. Order and item data are persisted by the selected persistence implementation.
9. Important Backend and Frontend behavior is tested.
10. The project is version-controlled in Git.

## 10. Future OKP Integration Considerations

Before integration, verify the applicable internal standards for:
- Spin and Bounded Context architecture.
- REST contract conventions.
- Authentication and authorization.
- Service-to-service communication.
- Deployment and runtime requirements.
- Configuration and secrets management.

This specification does not assume that the training project's local architecture can be deployed unchanged into OKP.