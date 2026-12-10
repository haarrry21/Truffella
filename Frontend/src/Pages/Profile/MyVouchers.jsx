import styles from './Profile.module.css'

const pointRewards = [
  { title: '₹100 off your order', points: 500, icon: 'ri-price-tag-3-line', detail: 'Use on orders over ₹799' },
  { title: 'Free delivery', points: 300, icon: 'ri-truck-line', detail: 'One complimentary delivery' },
  { title: '₹250 off your order', points: 900, icon: 'ri-gift-line', detail: 'Use on orders over ₹1,499' },
]

const coupons = [
  { code: 'SWEET15', title: '15% off cakes', detail: 'On cakes and celebration treats', tag: '15% OFF' },
  { code: 'BERRY10', title: '10% off berry treats', detail: 'On selected berry desserts', tag: '10% OFF' },
  { code: 'WELCOME100', title: '₹100 off your first order', detail: 'On your first order over ₹599', tag: '₹100 OFF' },
]

const vouchers = [
  { code: 'TRF-GIFT-250', value: '₹250', detail: 'Gift voucher · Sample balance ₹250' },
  { code: 'TRF-GIFT-500', value: '₹500', detail: 'Gift voucher · Sample balance ₹500' },
  { code: 'TRF-GIFT-1000', value: '₹1,000', detail: 'Gift voucher · Sample balance ₹1,000' },
]

const MyVouchers = () => (
  <main className={styles.page}>
    <header className={styles.header}>
      <p className={styles.eyebrow}>Your account</p>
      <h1>My Vouchers</h1>
      <p className={styles.subtitle}>Sweet points, tasty coupons, and gift vouchers in one place.</p>
    </header>

    <div className={styles.voucherSections}>
      <section className={`${styles.card} ${styles.voucherDashboard}`} aria-label="Points, coupons, and vouchers">
        <p className={styles.voucherSampleNotice}>
          <i className="ri-information-line" aria-hidden="true"></i>
          These are sample rewards for preview only; they are not redeemable.
        </p>

      <div className={styles.voucherPanel} role="group" aria-labelledby="sweet-points-heading">
        <div className={styles.voucherSectionHeading}>
          <span className={styles.voucherIcon}><i className="ri-copper-coin-line" aria-hidden="true"></i></span>
          <div>
            <p className={styles.eyebrow}>Loyalty rewards</p>
            <h2 id="sweet-points-heading">Sweet Points</h2>
          </div>
          <div className={styles.pointsBalance}>
            <strong>1,250</strong>
            <span>sample points</span>
          </div>
        </div>
        <div className={styles.voucherGrid}>
          {pointRewards.map((reward) => (
            <article className={styles.rewardCard} key={reward.title}>
              <span className={styles.rewardIcon}><i className={reward.icon} aria-hidden="true"></i></span>
              <span className={styles.rewardPoints}>{reward.points} points</span>
              <h3>{reward.title}</h3>
              <p>{reward.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.voucherPanel} role="group" aria-labelledby="coupons-heading">
        <div className={styles.voucherSectionHeading}>
          <span className={styles.voucherIcon}><i className="ri-coupon-3-line" aria-hidden="true"></i></span>
          <div>
            <p className={styles.eyebrow}>Special offers</p>
            <h2 id="coupons-heading">Tasty Coupons</h2>
          </div>
        </div>
        <div className={styles.voucherGrid}>
          {coupons.map((coupon) => (
            <article className={styles.couponCard} key={coupon.code}>
              <span className={styles.couponTag}>{coupon.tag}</span>
              <h3>{coupon.title}</h3>
              <p>{coupon.detail}</p>
              <span className={styles.couponCode}>{coupon.code}</span>
              <small>Sample code</small>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.voucherPanel} role="group" aria-labelledby="vouchers-heading">
        <div className={styles.voucherSectionHeading}>
          <span className={styles.voucherIcon}><i className="ri-gift-2-line" aria-hidden="true"></i></span>
          <div>
            <p className={styles.eyebrow}>Share something sweet</p>
            <h2 id="vouchers-heading">Vouchers</h2>
          </div>
        </div>
        <div className={styles.voucherGrid}>
          {vouchers.map((voucher) => (
            <article className={styles.giftVoucherCard} key={voucher.code}>
              <span className={styles.giftVoucherValue}>{voucher.value}</span>
              <span className={styles.giftVoucherTitle}>Truffella Gift Voucher</span>
              <p>{voucher.detail}</p>
              <span className={styles.couponCode}>{voucher.code}</span>
            </article>
          ))}
        </div>
      </div>
      </section>
    </div>
  </main>
)

export default MyVouchers
