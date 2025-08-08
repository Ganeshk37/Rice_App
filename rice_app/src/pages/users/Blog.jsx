import React, { useState } from "react";
import blogPosts from "../../api/blogs"; // Import your blog data
import Footer from '../../components/common/Footer';


const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper: group posts into chunks of 4
  const chunkArray = (arr, size) => {
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  };

  const groupedPosts = chunkArray(filteredPosts, 4);

  return (
    <>
      {/* Contact Us Header Section */}
      <div className="text-center py-5 position-relative bg-light blog-section" style={{ minHeight: '70vh' }}>
        <div
          className="mx-auto blog px-4 py-2 shadow-lg rounded-4 bg-white d-inline-block"
          style={{
            transform: 'translateY(30%)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
            minWidth: '350px',
            borderRadius: '20px',
          }}
        >
          <h3 className="fw-bold m-0">
            <span style={{ color: '#38a169' }}>Rice</span>{' '}
            <span style={{ color: '#2b6cb0' }}>Blogs</span>
          </h3>
        </div>
      </div>

      {/* Blog Section */}
      <div className="container py-5">
        <h2 className="text-center mb-4" style={{ color: "#4B5320" }}>
          🌾 Grains of Wisdom: Explore the World of Rice
        </h2>

        {/* Search Bar */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search blog titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Blog Cards in rows of 4 */}
        {groupedPosts.map((group, rowIndex) => (
          <div className="row" key={rowIndex}>
            {group.map((post, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div
                  className="card h-100 shadow blog-card"
                  style={{ borderRadius: "15px" }}
                >
                  <img
                    src={post.image}
                    className="card-img-top"
                    alt={post.title}
                    style={{
                      borderTopLeftRadius: "15px",
                      borderTopRightRadius: "15px",
                      height: "200px",
                      objectFit: "cover",
                      transition: "transform 0.3s",
                    }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{post.title}</h5>
                    <p className="text-muted" style={{ fontSize: "14px" }}>
                      {post.date}
                    </p>
                    <p className="card-text">{post.description}</p>
                    <a href="#" className="btn btn-outline-success mt-auto">
                      Read More
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="text-center text-muted">No blog posts found.</div>
        )}
      </div>
      <Footer/>
    </>
  );
};

export default Blog;
