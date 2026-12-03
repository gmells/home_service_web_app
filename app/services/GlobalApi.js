import { gql, request } from "graphql-request";

// Hygraph content API. NEXT_PUBLIC_MASTER_URL_KEY is the project's
// environment id (the part after /content/ in the Content API URL).
const MASTER_URL =
  "https://eu-west-2.cdn.hygraph.com/content/" +
  process.env.NEXT_PUBLIC_MASTER_URL_KEY +
  "/master";

// Every value goes in as a GraphQL variable, never pasted into the query
// text, so names with quotes or spaces can't break or change a query.
const run = (query, variables) => {
  if (!process.env.NEXT_PUBLIC_MASTER_URL_KEY) {
    return Promise.reject(
      new Error("NEXT_PUBLIC_MASTER_URL_KEY is not set (see .env.example)")
    );
  }
  return request(MASTER_URL, query, variables);
};

// Reads resolve to {} on failure (missing config, network down) so pages
// render empty lists instead of crashing; the cause goes to the console.
export const safeRead = (promise) =>
  promise.catch((err) => {
    console.warn("Hygraph request failed:", err?.message ?? err);
    return {};
  });

const BUSINESS_FIELDS = `
  about
  address
  category {
    name
  }
  contactPerson
  email
  id
  name
  image {
    url
  }
`;

export const getCategory = () =>
  run(gql`
    query Category {
      categories {
        bgcolour {
          hex
        }
        id
        name
        icon {
          url
        }
      }
    }
  `);

export const getAllBusinessList = () =>
  run(gql`
    query BusinessLists {
      businessLists {
        ${BUSINESS_FIELDS}
      }
    }
  `);

export const getBusinessByCategory = (category) =>
  run(
    gql`
      query BusinessByCategory($category: String) {
        businessLists(where: { category: { name: $category } }) {
          ${BUSINESS_FIELDS}
        }
      }
    `,
    { category }
  );

export const getBusinessById = (id) =>
  run(
    gql`
      query GetBusinessById($id: ID) {
        businessList(where: { id: $id }) {
          ${BUSINESS_FIELDS}
        }
      }
    `,
    { id }
  );

export const createNewBooking = (businessId, date, time, userEmail, userName) =>
  run(
    gql`
      mutation CreateBooking(
        $businessId: ID
        $date: String
        $time: String
        $userEmail: String
        $userName: String
      ) {
        createBooking(
          data: {
            bookingStatus: booked
            businessList: { connect: { id: $businessId } }
            date: $date
            time: $time
            userEmail: $userEmail
            userName: $userName
          }
        ) {
          id
        }
        publishManyBookings(to: PUBLISHED) {
          count
        }
      }
    `,
    { businessId, date, time, userEmail, userName }
  );

export const BusinessBookedSlot = (businessId, date) =>
  run(
    gql`
      query BusinessBookedSlot($businessId: ID, $date: String) {
        bookings(
          where: { businessList_every: { id: $businessId }, date: $date }
        ) {
          date
          time
        }
      }
    `,
    { businessId, date }
  );

export const GetUserBookingHistory = (userEmail) =>
  run(
    gql`
      query GetUserBookingHistory($userEmail: String) {
        bookings(where: { userEmail: $userEmail }, orderBy: publishedAt_DESC) {
          id
          businessList {
            name
            image {
              url
            }
            contactPerson
            address
          }
          date
          time
        }
      }
    `,
    { userEmail }
  );

export const deleteBooking = (bookingId) =>
  run(
    gql`
      mutation DeleteBooking($bookingId: ID) {
        deleteBooking(where: { id: $bookingId }) {
          id
        }
      }
    `,
    { bookingId }
  );
