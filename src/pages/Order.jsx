import { useEffect, useState } from "react";
import api from "../services/api";
import {
  Package,
  Calendar,
  MapPin,
  Phone,
  User,
  CreditCard,
  LeafyGreen,
  Heart,
} from "lucide-react";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import Loading from "../components/Loading";
import moment from "moment";
import TablePagination from "@mui/material/TablePagination";
import { useMyContext } from "../store/ContextApi";
import { formatGreetingName } from "../utils/nameUtils";
import { handleApiError } from "../utils/errorHandler";
import { scrollToTop } from "../utils/ScrollToTop";
import { formatMoney } from "../utils/currencyUtils";

function MyOrdersPage({ exchangeRates, selectedCurrency }) {
  const { currentUser } = useMyContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [page, setPage] = useState(() => {
    const pageFromUrl = Number(searchParams.get("p"));

    return Number.isInteger(pageFromUrl) && pageFromUrl > 0
      ? pageFromUrl - 1
      : 0;
  });
  const ordersPerPage = 6;
  const totalPages = Math.ceil(orders.length / ordersPerPage);
  useEffect(() => {
    scrollToTop();
  }, [page]);
  useEffect(() => {
    if (loading) return;

    const pageParam = searchParams.get("p");

    // Initialize page parameter if missing
    if (!pageParam) {
      setSearchParams({ p: "1" }, { replace: true });
      return;
    }

    const pageNumber = Number(pageParam);

    const isValidPage =
      Number.isInteger(pageNumber) &&
      pageNumber >= 1 &&
      (orders.length === 0 || pageNumber <= totalPages);

    if (!isValidPage) {
      navigate("/not-found", { replace: true });
      return;
    }

    setPage(pageNumber - 1);
  }, [
    loading,
    orders.length,
    totalPages,
    searchParams,
    setSearchParams,
    navigate,
  ]);
  useEffect(() => {
    const pageFromUrl = Number(searchParams.get("p"));

    if (Number.isInteger(pageFromUrl) && pageFromUrl > 0) {
      setPage(pageFromUrl - 1);
    }
  }, [searchParams]);

  const formattedFirstName = formatGreetingName(currentUser?.firstName);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await api.get(`/orders/my-orders`);

      setOrders(response.data);
    } catch (error) {
      handleApiError(
        error,
        "Unable to load your orders. Please try again later.",
      );
    } finally {
      setLoading(false);
    }
  };
  const paginatedOrders = orders.slice(
    page * ordersPerPage,
    page * ordersPerPage + ordersPerPage,
  );
  const handlePageChange = (event, newPage) => {
    setPage(newPage);

    const params = new URLSearchParams(searchParams);

    params.set("p", newPage + 1);

    setSearchParams(params, {
      replace: true,
    });

    // scrollToTop();
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4">
        <Loading />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-8xl ">
        {/* Header - appears AFTER loading */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3 px-6 py-3">
            <h2 className="text-2xl font-bold text-[#1e5146]">
              👋 {formattedFirstName}!
            </h2>
          </div>

          <h2 className="text-3xl font-bold text-gray-800">Your Orders</h2>
        </div>

        {/* Orders content */}
        {orders.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center shadow">
            <Package className="mx-auto mb-4 h-12 w-12 text-gray-400" />

            <p className="text-lg text-gray-500">
              No orders, yet! Buy healthcare services for your loved ones{" "}
              <NavLink
                to="/services"
                className="font-semibold text-[#1e5146] hover:underline"
              >
                here
              </NavLink>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="mt-8 flex justify-end rounded-b-xl md:w-auto w-full">
              <TablePagination
                component="div"
                count={orders.length}
                page={page}
                onPageChange={handlePageChange}
                rowsPerPage={ordersPerPage}
                rowsPerPageOptions={[]}
                labelRowsPerPage=""
              />
            </div>
            {paginatedOrders.map((order, index) => {
              const serialNumber =
                orders.length - (page * ordersPerPage + index);
              return (
                <div
                  key={order.id}
                  className="overflow-hidden mb-5 w-full sm:w-auto m-auto rounded-2xl bg-white shadow transition hover:shadow-lg"
                >
                  {/* Header */}
                  <div
                    className={`flex items-center justify-between ${
                      order.orderStatus === "DELIVERED"
                        ? "bg-[#1e5146]"
                        : order.orderStatus === "CANCELED"
                          ? "bg-red-500"
                          : order.orderStatus === "IN_PROCESS"
                            ? "bg-yellow-500"
                            : order.orderStatus === "PENDING"
                              ? "bg-yellow-800"
                              : "bg-lime-500"
                    } px-6 py-4 text-white`}
                  >
                    <div className="flex items-center gap-1">
                      <Package size={22} />
                      <h3 className="text-xl font-semibold relative top-1">
                        {serialNumber}
                      </h3>
                    </div>
                    <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-semibold backdrop-blur-sm">
                      {order.orderStatus}
                    </span>
                  </div>

                  {/* Order Details */}
                  <div className="order-details-grid gap-x-6 gap-y-6 p-6">
                    <div className="flex gap-3">
                      <User className="mt-1 text-[#1e5146]" size={18} />
                      <div>
                        <p className="text-sm text-gray-500">Recipient</p>
                        <p className="font-medium">
                          {order.recipientName.length > 20
                            ? `${order.recipientName.slice(0, 20)}...`
                            : order.recipientName}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Phone className="mt-1 text-[#1e5146]" size={18} />
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p>{order.recipientPhone}</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Heart className="mt-1 text-[#1e5146]" size={18} />
                      <div>
                        <p className="text-sm text-gray-500">Relationship</p>
                        <p>{order.relationship}</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Calendar className="mt-1 text-[#1e5146]" size={18} />
                      <div>
                        <p className="text-sm text-gray-500">Ordered At</p>
                        <p>
                          {order.createdAt
                            ? moment(order.createdAt).format("MMMM DD, YYYY")
                            : "Invalid Date"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <CreditCard className="mt-1 text-[#1e5146]" size={18} />
                      <div>
                        <p className="text-sm text-gray-500">Total</p>
                        <p className="text-lg font-bold text-green-600">
                          {formatMoney(order.totalPrice, order.currency, 1)}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Message */}
                  <div className="border-t  px-6 py-5">
                    <div className="rounded-lg border border-emerald-200 bg-white p-4">
                      {order.message?.trim() ? (
                        <p className="whitespace-pre-wrap text-gray-700">
                          {order.message}
                        </p>
                      ) : (
                        <p className="italic text-gray-500">
                          No personal message was included with this order.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Services */}
                  <div className="border-t bg-gray-50 px-6 py-5">
                    <h4 className="mb-4 text-lg font-semibold text-gray-700">
                      Services
                    </h4>

                    {order.services?.length > 0 ? (
                      <div className="space-y-3">
                        {order.services.map((service) => (
                          <div
                            key={service.id}
                            className="flex items-start justify-between rounded-lg bg-white px-4 py-3"
                          >
                            <div className="flex flex-1 items-start min-w-0">
                              <span className="w-1/2 font-bold text-gray-700">
                                {service.title}
                              </span>

                              <span className="ml-2 h-[50px] flex-1 overflow-y-auto text-sm text-gray-600">
                                {service.description}
                              </span>
                            </div>

                            <span className="ml-3 font-semibold text-[#1e5146]">
                              {formatMoney(
                                service.price,
                                order.currency,
                                order.exchangeRate,
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">No services available.</p>
                    )}
                  </div>
                </div>
              );
            })}
            <div className="mt-8 flex justify-end rounded-b-xl md:w-auto w-[85%]">
              <TablePagination
                component="div"
                count={orders.length}
                page={page}
                onPageChange={handlePageChange}
                rowsPerPage={ordersPerPage}
                rowsPerPageOptions={[]}
                labelRowsPerPage=""
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrdersPage;
