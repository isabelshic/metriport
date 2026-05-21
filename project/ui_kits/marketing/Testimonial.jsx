// Testimonial.jsx
function Testimonial() {
  return (
    <section className="mk-testimonial">
      <div className="mk-testimonial-inner">
        <div className="eyebrow" style={{ color: 'var(--accent-bright)' }}>CUSTOMER · RTHM</div>
        <blockquote className="mk-quote">
          “Working with Metriport is exceptional — they provide engineering and onboarding support, and helped us automate our patient record retrieval. Being able to get clinical notes in seconds significantly improved our patient intake experience.”
        </blockquote>
        <div className="mk-attribution">
          <div className="mk-avatar"></div>
          <div>
            <div className="mk-attr-name">Mike Snyder, MD</div>
            <div className="mk-attr-title">Chief Medical Officer · RTHM</div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Testimonial = Testimonial;
