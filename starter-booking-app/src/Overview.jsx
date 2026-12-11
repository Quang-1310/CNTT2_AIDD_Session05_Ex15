import {useEffect, useState} from 'react';
import {formatDate} from './dateUtils.js';

const DEFAULT_DATE = '2026-12-14';

export default function Overview({onBookRoom}) {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_DATE);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetch(`/api/overview?date=${encodeURIComponent(selectedDate)}`)
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(result.error || 'Không tải được dữ liệu tổng quan');
        }
        return result;
      })
      .then((data) => {
        if (active) {
          setOverview(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedDate]);

  const handleDateChange = (event) => {
    setSelectedDate(event.target.value || DEFAULT_DATE);
  };

  return (
    <section className="overview-page" aria-label="Tổng quan phòng họp">
      <div className="overview-toolbar">
        <p className="overview-subtitle">Theo dõi nhanh tình trạng phòng và lịch họp trong ngày</p>
        <label className="overview-date-picker">
          <span>Ngày xem</span>
          <input type="date" value={selectedDate} onChange={handleDateChange} />
        </label>
      </div>

      {error && <p className="error-text">{error}</p>}

      {loading && !overview ? (
        <p className="status-text">Đang tải dữ liệu tổng quan...</p>
      ) : (
        overview && (
          <>
            <div className="kpi-grid" aria-label="Chỉ số tổng hợp">
              <article className="kpi-card">
                <p className="kpi-label">Tổng số phòng</p>
                <p className="kpi-value">{overview.summary.totalRooms}</p>
                <p className="kpi-subtext">Phòng họp hiện có</p>
              </article>
              <article className="kpi-card">
                <p className="kpi-label">Lịch họp trong ngày</p>
                <p className="kpi-value">{overview.summary.dayBookingsCount}</p>
                <p className="kpi-subtext">{formatDate(overview.date)}</p>
              </article>
              <article className="kpi-card">
                <p className="kpi-label">Phòng đã có lịch</p>
                <p className="kpi-value">
                  {overview.summary.bookedRoomsCount}/{overview.summary.totalRooms} phòng
                </p>
                <p className="kpi-subtext">Tổng {overview.summary.totalActiveBookings} lịch còn hiệu lực</p>
              </article>
            </div>

            <section className="overview-section" aria-label="Tình trạng từng phòng trong ngày">
              <h2 className="section-title">Tình trạng phòng trong ngày</h2>
              {overview.rooms.length === 0 ? (
                <div className="empty-state">
                  <p>Chưa có phòng họp nào.</p>
                </div>
              ) : (
                <div className="room-grid">
                  {overview.rooms.map((room) => (
                    <article key={room.id} className="room-card">
                      <div className="room-card-info">
                        <div className="overview-room-header">
                          <h3 className="room-name">{room.name}</h3>
                          <span className={room.bookingsCount > 0 ? 'status-badge status-busy' : 'status-badge status-free'}>
                            {room.bookingsCount > 0 ? `${room.bookingsCount} lịch` : 'Trống cả ngày'}
                          </span>
                        </div>
                        <p className="room-capacity">Sức chứa: {room.capacity} người</p>
                        {room.bookings.length > 0 ? (
                          <ul className="room-slot-list">
                            {room.bookings.map((booking) => (
                              <li key={booking.id} className="room-slot-item">
                                {booking.startTime}–{booking.endTime} · {booking.title} ({booking.owner})
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="overview-room-empty">Chưa có lịch nào trong ngày.</p>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn-primary room-book-btn"
                        onClick={() => onBookRoom(room.id, overview.date)}
                      >
                        Đặt phòng này
                      </button>
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="overview-section" aria-label="Danh sách lịch họp trong ngày">
              <h2 className="section-title">Lịch họp trong ngày ({formatDate(overview.date)})</h2>
              {overview.bookings.length === 0 ? (
                <div className="empty-state">
                  <p>Chưa có lịch họp nào trong ngày này.</p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onBookRoom(null, overview.date)}
                  >
                    Đặt phòng
                  </button>
                </div>
              ) : (
                <div className="booking-list">
                  {overview.bookings.map((booking) => (
                    <article key={booking.id} className="booking-card">
                      <div className="booking-card-main">
                        <div className="booking-info">
                          <h3 className="booking-title">{booking.title}</h3>
                          <p className="booking-room">
                            {booking.roomName} · Người đặt: {booking.owner}
                          </p>
                          <p className="booking-time">
                            {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )
      )}
    </section>
  );
}
