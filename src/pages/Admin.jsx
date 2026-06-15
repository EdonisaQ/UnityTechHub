import { useState } from "react";
import { useEffect } from "react";

export default function Admin() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingCourseIndex, setEditingCourseIndex] = useState(null);
  const [editingPostIndex, setEditingPostIndex] = useState(null);

  // Load courses from localStorage
  const [courses, setCourses] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("courses");
      if (saved) return JSON.parse(saved);
    }
  return [
  {
    title: "LLM Engineering & Fine-tuning",
    slug: "llm-engineering",
    category: "AI & Data",
    level: "Advanced",
    instructor: "Unknown",
    duration: "6 months",
    price: "$1249",
    imageUrl: "",
    description: "",
    featured: false
  },
  {
    title: "Product Design Systems",
    slug: "product-design-systems",
    category: "UX Design",
    level: "Beginner",
    instructor: "Unknown",
    duration: "4 months",
    price: "$649",
    imageUrl: "",
    description: "",
    featured: false
  },
  {
    title: "Data Analytics with Python",
    slug: "data-analytics-python",
    category: "AI & Data",
    level: "Beginner",
    instructor: "Unknown",
    duration: "5 months",
    price: "$549",
    imageUrl: "",
    description: "",
    featured: false
  },
  {
    title: "Next.js Masterclass",
    slug: "nextjs-masterclass",
    category: "Web Development",
    level: "Advanced",
    instructor: "Unknown",
    duration: "3 months",
    price: "$799",
    imageUrl: "",
    description: "",
    featured: false
  },
  {
    title: "UI/UX Design for Mobile Apps",
    slug: "uiux-mobile-apps",
    category: "Design",
    level: "Intermediate",
    instructor: "Unknown",
    duration: "4 months",
    price: "$699",
    imageUrl: "",
    description: "",
    featured: false
  }
];

  });

  // Load posts from localStorage
  const [posts, setPosts] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("posts");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("courses", JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const handleDeleteCourse = (index) => {
    const updatedCourses = courses.filter((_, i) => i !== index);
    setCourses(updatedCourses);
  };

  const handleEditCourse = (index) => {
    setEditingCourseIndex(index);
    setShowCourseModal(true);
  };

  const handleSaveCourse = (e) => {
    e.preventDefault();
    const form = e.target;
    const newCourse = {
      title: form.title.value,
      slug: form.slug.value,
      category: form.category.value,
      level: form.level.value,
      instructor: form.instructor.value,
      duration: form.duration.value,
      price: `$${form.price.value}`,
      imageUrl: form.imageUrl.value,
      description: form.description.value,
      featured: form.featured.checked,
    };

    if (editingCourseIndex !== null) {
      const updatedCourses = [...courses];
      updatedCourses[editingCourseIndex] = newCourse;
      setCourses(updatedCourses);
      setEditingCourseIndex(null);
    } else {
      setCourses([...courses, newCourse]);
    }

    setShowCourseModal(false);
    form.reset();
  };

  const handleDeletePost = (index) => {
    const updatedPosts = posts.filter((_, i) => i !== index);
    setPosts(updatedPosts);
  };

  const handleEditPost = (index) => {
    setEditingPostIndex(index);
    setShowBlogModal(true);
  };

  const handleSavePost = (e) => {
    e.preventDefault();
    const form = e.target;
    const newPost = {
      title: form.title.value,
      slug: form.slug.value,
      content: form.content.value,
      status: "Published",
    };

    if (editingPostIndex !== null) {
      const updatedPosts = [...posts];
      updatedPosts[editingPostIndex] = newPost;
      setPosts(updatedPosts);
      setEditingPostIndex(null);
    } else {
      setPosts([...posts, newPost]);
    }

    setShowBlogModal(false);
    form.reset();
  };

  // Load messages from localStorage
  const [messages, setMessages] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("messages");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  // Load enrollments from localStorage
  const [enrollments, setEnrollments] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("enrollments");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem("enrollments", JSON.stringify(enrollments));
  }, [enrollments]);

  return (
    <div className="min-h-screen bg-[#020C1B] text-white flex">
      <aside className="hidden lg:flex flex-col w-64 bg-[#071423] border-r border-[#13233b] p-6">
        <div className="flex items-center gap-2 mb-10">
          <span className="font-bold text-lg">
            Unity <span className="text-[#00bf8f]">Tech Hub</span>
          </span>
        </div>

        <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00bf8f]/10 text-[#00bf8f] text-xs font-semibold w-fit">
          ADMIN
        </div>

        <nav className="flex-1 space-y-1">
          {["Dashboard", "Courses", "Blog", "Messages", "Enrollments"].map((label) => (
            <button
              key={label}
              onClick={() => setActiveTab(label)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium w-full text-left transition-all ${
                activeTab === label
                  ? "bg-[#00bf8f]/20 text-white"
                  : "text-gray-400 hover:bg-[#13233b] hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => {
            localStorage.removeItem("isLoggedIn");
            window.location.href = "/login";
          }}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-[#13233b] hover:text-white transition-all mt-4"
        >
          Sign out
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <main className="flex-1 p-6 lg:p-10 bg-[#020C1B]">
          {activeTab === "Dashboard" && (
            <>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00bf8f]/10 text-[#00bf8f] text-xs font-semibold w-fit mb-3">
                    Admin Control Center
                  </div>
                  <h1 className="text-3xl font-bold mb-2">Admin panel</h1>
                  <p className="text-gray-400">
                    Manage courses, blog posts, messages, and enrollments — all in one place.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  { label: "Courses", value: courses.length },
                  { label: "Blog Posts", value: posts.length },
                  { label: "Messages", value: messages.length },
                  { label: "Enrollments", value: enrollments.length },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#071423] rounded-2xl p-6 text-center border border-[#13233b]">
                    <p className="text-3xl font-bold text-[#00bf8f]">{stat.value}</p>
                    <p className="text-gray-400 mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>

              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {[
                  { label: "Manage Courses", desc: "Add, edit, delete" },
                  { label: "Write Blog", desc: "Publish posts" },
                  { label: "Messages", desc: "Student inquiries" },
                  { label: "Enrollments", desc: "Track student progress" },
                ].map((action) => (
                  <div key={action.label} className="bg-[#071423] rounded-2xl p-6 border border-[#13233b] hover:border-[#00bf8f]/50 transition">
                    <p className="text-[#00bf8f] font-semibold">{action.label}</p>
                    <p className="text-gray-400 text-sm mt-1">{action.desc}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
                <div className="bg-[#071423] rounded-2xl border border-[#13233b] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-lg">Latest Messages</h3>
                    <button className="text-[#00bf8f] text-sm font-medium hover:underline">
                      View all →
                    </button>
                  </div>
                  <p className="text-gray-400 text-sm">No messages yet.</p>
                </div>

                <div className="bg-[#071423] rounded-2xl border border-[#13233b] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-lg">Latest Courses</h3>
                    <button className="text-[#00bf8f] text-sm font-medium hover:underline">
                      Manage →
                    </button>
                  </div>
                  <div className="space-y-4">
                    {courses.map((course) => (
                      <div key={course.title} className="flex items-center justify-between border-b border-[#13233b] pb-3">
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-gray-400 text-sm">{course.level}</p>
                        </div>
                        <p className="text-gray-500 text-sm">6/6/2026</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#071423] rounded-2xl border border-[#13233b] p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">Student Activity</h3>
                  <button className="text-[#00bf8f] text-sm font-medium hover:underline">
                    View all →
                  </button>
                </div>
                <p className="text-gray-400 text-sm">No registrations yet.</p>
              </div>
            </>
          )}
          {activeTab === "Courses" && (
            <>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Courses</h1>
                <button
                  onClick={() => {
                    setEditingCourseIndex(null);
                    setShowCourseModal(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#00bf8f] text-[#020C1B] font-semibold hover:bg-[#00dba3] transition-all"
                >
                  + New Course
                </button>
              </div>

              <div className="bg-[#071423] rounded-2xl border border-[#13233b] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="text-gray-400 text-sm border-b border-[#13233b]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Title</th>
                      <th className="px-6 py-3 font-medium">Category</th>
                      <th className="px-6 py-3 font-medium">Level</th>
                      <th className="px-6 py-3 font-medium">Price</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map((course, i) => (
                      <tr key={i} className="border-b border-[#13233b] hover:bg-[#13233b]/40 transition">
                        <td className="px-6 py-4 font-medium">{course.title}</td>
                        <td className="px-6 py-4 text-gray-400">{course.category}</td>
                        <td className="px-6 py-4 text-gray-400">{course.level}</td>
                        <td className="px-6 py-4 text-[#00bf8f] font-semibold">{course.price}</td>
                        <td className="px-6 py-4 text-right space-x-3">
                          <button
                            onClick={() => handleEditCourse(i)}
                            className="text-gray-400 hover:text-[#00bf8f] transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteCourse(i)}
                            className="text-red-500 hover:text-red-400 transition"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {showCourseModal && activeTab === "Courses" && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-[#071423] rounded-2xl p-8 w-[700px] shadow-lg border border-[#13233b]">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">
                        {editingCourseIndex !== null ? "Edit Course" : "New Course"}
                      </h2>
                      <button
                        onClick={() => {
                          setShowCourseModal(false);
                          setEditingCourseIndex(null);
                        }}
                        className="text-gray-400 hover:text-white text-xl"
                      >
                        ✕
                      </button>
                    </div>

               <form onSubmit={handleSaveCourse} className="space-y-6">
  <div className="grid grid-cols-2 gap-4">
    <input
      name="title"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].title : ""}
      type="text"
      placeholder="Title"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <input
      name="slug"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].slug : ""}
      type="text"
      placeholder="Slug"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <input
      name="category"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].category : ""}
      type="text"
      placeholder="Category"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <select
      name="level"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].level : "Beginner"}
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white px-3 py-2 rounded-lg outline-none transition"
    >
      <option>Beginner</option>
      <option>Intermediate</option>
      <option>Advanced</option>
    </select>
    <input
      name="instructor"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].instructor : ""}
      type="text"
      placeholder="Instructor"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <input
      name="duration"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].duration : ""}
      type="text"
      placeholder="Duration"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <input
      name="price"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].price.replace("$", "") : ""}
      type="number"
      placeholder="Price"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
      required
    />
    <input
      name="imageUrl"
      defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].imageUrl : ""}
      type="text"
      placeholder="Image URL"
      className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none transition"
    />
  </div>

  <textarea
    name="description"
    defaultValue={editingCourseIndex !== null ? courses[editingCourseIndex].description : ""}
    placeholder="Description"
    className="bg-[#0B1628] border border-gray-700 focus:border-[#00bf8f] focus:ring-1 focus:ring-[#00bf8f] text-white placeholder-gray-400 px-3 py-2 rounded-lg outline-none w-full h-24 transition"
  ></textarea>

  <label className="flex items-center gap-2 text-gray-300">
    <input
      type="checkbox"
      name="featured"
      defaultChecked={editingCourseIndex !== null ? courses[editingCourseIndex].featured : false}
      className="accent-[#00bf8f]"
    />
    Featured Course
  </label>

  <div className="flex justify-end gap-3 mt-4">
    <button
      type="button"
      onClick={() => {
        setShowCourseModal(false);
        setEditingCourseIndex(null);
      }}
      className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition"
    >
      Cancel
    </button>
    <button
      type="submit"
      className="px-4 py-2 bg-[#00bf8f] text-[#020C1B] font-semibold rounded hover:bg-[#00dba3] transition"
    >
      {editingCourseIndex !== null ? "Save Changes" : "Add Course"}
    </button>
  </div>
</form>

                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "Blog" && (
            <>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold">Blog Posts</h1>
                <button
                  onClick={() => {
                    setEditingPostIndex(null);
                    setShowBlogModal(true);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#00bf8f] text-[#020C1B] font-semibold hover:bg-[#00dba3] transition-all"
                >
                  + New Post
                </button>
              </div>

              <div className="bg-[#071423] rounded-2xl border border-[#13233b] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="text-gray-400 text-sm border-b border-[#13233b]">
                    <tr>
                      <th className="px-6 py-3 font-medium">Title</th>
                      <th className="px-6 py-3 font-medium">Slug</th>
                      <th className="px-6 py-3 font-medium">Status</th>
                      <th className="px-6 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.length > 0 ? (
                      posts.map((post, i) => (
                        <tr key={i} className="border-b border-[#13233b] hover:bg-[#13233b]/40 transition">
                          <td className="px-6 py-4 font-medium">{post.title}</td>
                          <td className="px-6 py-4 text-gray-400">{post.slug}</td>
                          <td className="px-6 py-4 text-gray-400">{post.status}</td>
                          <td className="px-6 py-4 text-right space-x-3">
                            <button
                              onClick={() => handleEditPost(i)}
                              className="text-gray-400 hover:text-[#00bf8f] transition"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeletePost(i)}
                              className="text-red-500 hover:text-red-400 transition"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="border-b border-[#13233b]">
                        <td colSpan="4" className="px-6 py-6 text-center text-gray-400">
                          No posts yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {showBlogModal && activeTab === "Blog" && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-[#071423] rounded-2xl p-8 w-[700px] shadow-lg border border-[#13233b]">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold">
                        {editingPostIndex !== null ? "Edit Post" : "New Post"}
                      </h2>
                      <button
                        onClick={() => {
                          setShowBlogModal(false);
                          setEditingPostIndex(null);
                        }}
                        className="text-gray-400 hover:text-white text-xl"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleSavePost} className="space-y-4">
                      <input
                        name="title"
                        defaultValue={editingPostIndex !== null ? posts[editingPostIndex].title : ""}
                        type="text"
                        placeholder="Title"
                        className="bg-[#020C1B] p-2 rounded w-full"
                        required
                      />
                      <input
                        name="slug"
                        defaultValue={editingPostIndex !== null ? posts[editingPostIndex].slug : ""}
                        type="text"
                        placeholder="Slug"
                        className="bg-[#020C1B] p-2 rounded w-full"
                        required
                      />
                      <textarea
                        name="content"
                        defaultValue={editingPostIndex !== null ? posts[editingPostIndex].content : ""}
                        placeholder="Post content"
                        className="bg-[#020C1B] p-2 rounded w-full h-32"
                        required
                      ></textarea>

                      <div className="flex justify-end gap-3 mt-4">
                        <button
                          type="button"
                          onClick={() => {
                            setShowBlogModal(false);
                            setEditingPostIndex(null);
                          }}
                          className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500 transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-[#00bf8f] text-[#020C1B] font-semibold rounded hover:bg-[#00dba3] transition"
                        >
                          {editingPostIndex !== null ? "Save Changes" : "Publish"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "Messages" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold">Contact messages</h1>
              </div>

              <div className="bg-[#071423] rounded-2xl border border-[#13233b] p-6">
                {messages.length > 0 ? (
                  <ul className="space-y-4">
                    {messages.map((msg, index) => (
                      <li key={index} className="border-b border-[#13233b] pb-4 last:border-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-medium">{msg.name}</p>
                            <p className="text-gray-400 text-sm">{msg.email}</p>
                          </div>
                          <p className="text-gray-500 text-xs">{msg.date}</p>
                        </div>
                        {msg.subject && (
                          <p className="text-[#00bf8f] text-sm font-medium mb-2">Subject: {msg.subject}</p>
                        )}
                        <p className="text-gray-300 text-sm">{msg.message}</p>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-center text-gray-400 text-sm">No messages.</p>
                )}
              </div>
            </>
          )}

          {activeTab === "Enrollments" && (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold">Enrollments</h1>
              </div>

              <div className="bg-[#071423] rounded-2xl border border-[#13233b] overflow-hidden">
                {enrollments.length > 0 ? (
                  <table className="w-full text-left">
                    <thead className="text-gray-400 text-sm border-b border-[#13233b]">
                      <tr>
                        <th className="px-6 py-3 font-medium">Name</th>
                        <th className="px-6 py-3 font-medium">Email</th>
                        <th className="px-6 py-3 font-medium">Phone</th>
                        <th className="px-6 py-3 font-medium">Course</th>
                        <th className="px-6 py-3 font-medium">Status</th>
                        <th className="px-6 py-3 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {enrollments.map((enrollment, i) => (
                        <tr key={i} className="border-b border-[#13233b] hover:bg-[#13233b]/40 transition">
                          <td className="px-6 py-4 font-medium">{enrollment.name}</td>
                          <td className="px-6 py-4 text-gray-400 text-sm">{enrollment.email}</td>
                          <td className="px-6 py-4 text-gray-400 text-sm">{enrollment.phone}</td>
                          <td className="px-6 py-4 text-gray-400 text-sm">{enrollment.course}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500/20 text-yellow-300">
                              {enrollment.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-gray-500 text-sm">{enrollment.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="p-6 text-center text-gray-400">
                    <p>No enrollments yet.</p>
                  </div>
                )}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}