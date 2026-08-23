function NewsCard({ news }) {
  return (
    <div className="card border-0 shadow-lg hover-shadow transition-all mb-4 overflow-hidden"
         style={{
           transition: 'all 0.3s ease',
           borderRadius: '12px',
           cursor: 'pointer'
         }}
         onMouseEnter={(e) => {
           e.currentTarget.style.transform = 'translateY(-5px)';
           e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
         }}
         onMouseLeave={(e) => {
           e.currentTarget.style.transform = 'translateY(0)';
           e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.08)';
         }}>
      
      {/* Image with gradient overlay */}
      {news.image && (
        <div className="position-relative overflow-hidden" style={{ height: "220px" }}>
          <img
            src={`http://localhost:5000/uploads/${news.image}`}
            className="card-img-top w-100 h-100"
            style={{ 
              objectFit: "cover",
              transition: 'transform 0.5s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          />
          <div className="position-absolute top-0 start-0 w-100 h-100" 
               style={{ 
                 background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.3))' 
               }}>
          </div>
          {/* Category badge on image */}
          <span className="position-absolute top-3 start-3 px-3 py-1 rounded-pill text-white fw-bold shadow-sm"
                style={{ 
                  background: 'rgba(0,123,255,0.85)',
                  fontSize: '0.8rem',
                  backdropFilter: 'blur(4px)'
                }}>
            {news.category?.name}
          </span>
        </div>
      )}
      
      <div className="card-body p-4">
        {/* Title with gradient text effect */}
        <h5 className="card-title fw-bold mb-3 text-dark" 
            style={{
              fontSize: '1.25rem',
              lineHeight: '1.4',
              minHeight: '3.5rem',
              display: '-webkit-box',
              WebkitLineClamp: '2',
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden'
            }}>
          {news.title}
        </h5>
        
        {/* Description with gradient fade */}
        <div className="position-relative mb-4">
          <p className="card-text text-muted mb-0" 
             style={{
               fontSize: '0.95rem',
               lineHeight: '1.6',
               display: '-webkit-box',
               WebkitLineClamp: '3',
               WebkitBoxOrient: 'vertical',
               overflow: 'hidden'
             }}>
            {news.description}
          </p>
          <div className="position-absolute bottom-0 end-0 w-25 h-25"
               style={{
                 background: 'linear-gradient(to right, transparent, white)'
               }}>
          </div>
        </div>
        
        {/* Bottom metadata section */}
        <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
          <div className="d-flex align-items-center gap-2">
            {/* Target audience badge */}
            <span className="badge rounded-pill px-3 py-2 d-flex align-items-center gap-1"
                  style={{ 
                    background: 'linear-gradient(135deg, #28a745, #20c997)',
                    color: 'white',
                    fontSize: '0.85rem'
                  }}>
              <i className={`fas ${
                news.targetAudience === 'student' ? 'fa-user-graduate' :
                news.targetAudience === 'teacher' ? 'fa-chalkboard-teacher' : 
                'fa-users'
              }`}></i>
              <span className="text-capitalize">{news.targetAudience}</span>
            </span>
            
            {/* Date badge */}
            <span className="badge bg-light text-dark rounded-pill px-3 py-2 d-flex align-items-center gap-1 shadow-sm"
                  style={{ fontSize: '0.85rem' }}>
              <i className="far fa-calendar-alt text-primary"></i>
              <span>{news.date.split("T")[0]}</span>
            </span>
          </div>
          
          {/* Read more button */}
          <button className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-1"
                  style={{ 
                    color: '#0d6efd',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = '6px';
                    e.currentTarget.style.color = '#0a58ca';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = '4px';
                    e.currentTarget.style.color = '#0d6efd';
                  }}>
            <i className="fas fa-arrow-right" style={{ fontSize: '0.9rem' }}></i>
          </button>
        </div>
      </div>
      
      {/* Decorative accent */}
      <div className="position-absolute top-0 end-0 w-4 h-100" 
           style={{
             background: 'linear-gradient(to bottom, #667eea, #764ba2)',
             width: '4px'
           }}>
      </div>
    </div>
  );
}

export default NewsCard;