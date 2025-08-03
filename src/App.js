import React, { useState, useEffect, createContext, useContext } from "react";
import { Search, Calendar, Clock, User, Mail, Phone, Star, MapPin, ChevronLeft, Check, AlertCircle } from "lucide-react";
import './App.css'


const doctorsData = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["9:00 AM - 10:00 AM", "2:00 PM - 3:00 PM", "4:00 PM - 5:00 PM"]
    },
    rating: 4.8,
    experience: "15 years",
    location: "Apollo Hospital, Mumbai",
    consultationFee: "₹800",
    about: "Specialist in heart diseases with extensive experience in cardiac surgery and interventional cardiology."
  },
  {
    id: 2,
    name: "Dr. Rajesh Kumar",
    specialization: "Dermatologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Tomorrow",
      slots: ["10:00 AM - 11:00 AM", "3:00 PM - 4:00 PM"]
    },
    rating: 4.6,
    experience: "12 years",
    location: "Max Hospital, Delhi",
    consultationFee: "₹600",
    about: "Expert in skin disorders, cosmetic dermatology, and dermatological surgery."
  },
  {
    id: 3,
    name: "Dr. Anita Desai",
    specialization: "Pediatrician",
    image: "https://images.unsplash.com/photo-1594824475863-15ffd28b2caf?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Fully Booked",
      slots: []
    },
    rating: 4.9,
    experience: "18 years",
    location: "Fortis Hospital, Bangalore",
    consultationFee: "₹700",
    about: "Specialized in child healthcare, vaccinations, and pediatric emergencies."
  },
  {
    id: 4,
    name: "Dr. Suresh Patel",
    specialization: "Orthopedic",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["11:00 AM - 12:00 PM", "5:00 PM - 6:00 PM"]
    },
    rating: 4.7,
    experience: "20 years",
    location: "AIIMS, New Delhi",
    consultationFee: "₹900",
    about: "Expert in joint replacement, sports injuries, and spine surgery."
  },
  {
    id: 5,
    name: "Dr. Meera Singh",
    specialization: "Gynecologist",
    image: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["9:30 AM - 10:30 AM", "2:30 PM - 3:30 PM", "6:00 PM - 7:00 PM"]
    },
    rating: 4.8,
    experience: "16 years",
    location: "Lilavati Hospital, Mumbai",
    consultationFee: "₹750",
    about: "Specialist in women's health, pregnancy care, and minimally invasive surgery."
  },
  {
    id: 6,
    name: "Dr. Vikram Reddy",
    specialization: "Neurologist",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "On Leave",
      slots: []
    },
    rating: 4.9,
    experience: "22 years",
    location: "Medanta Hospital, Gurgaon",
    consultationFee: "₹1000",
    about: "Expert in brain and nervous system disorders, stroke treatment, and epilepsy management."
  },
  {
    id: 7,
    name: "Dr. Anjali Verma",
    specialization: "Psychiatrist",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Tomorrow",
      slots: ["11:00 AM - 12:00 PM", "4:00 PM - 5:00 PM"]
    },
    rating: 4.7,
    experience: "14 years",
    location: "KIMS, Hyderabad",
    consultationFee: "₹850",
    about: "Experienced in treating mental health issues, anxiety disorders, and depression."
  },
  {
    id: 8,
    name: "Dr. Faizan Khan",
    specialization: "ENT Specialist",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["10:30 AM - 11:30 AM", "3:30 PM - 4:30 PM"]
    },
    rating: 4.5,
    experience: "11 years",
    location: "Ruby Hall Clinic, Pune",
    consultationFee: "₹550",
    about: "Specialist in ear, nose, throat, and allergy-related issues."
  },
  {
    id: 9,
    name: "Dr. Kavitha Nair",
    specialization: "Ophthalmologist",
    image: "https://images.unsplash.com/photo-1628174225963-70d9b9d2c5eb?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["12:00 PM - 1:00 PM", "5:00 PM - 6:00 PM"]
    },
    rating: 4.8,
    experience: "10 years",
    location: "LV Prasad Eye Institute, Hyderabad",
    consultationFee: "₹700",
    about: "Expert in cataract surgery, laser vision correction, and retina care."
  },
  {
    id: 10,
    name: "Dr. Arvind Menon",
    specialization: "Urologist",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Tomorrow",
      slots: ["2:00 PM - 3:00 PM", "6:00 PM - 7:00 PM"]
    },
    rating: 4.6,
    experience: "17 years",
    location: "Global Hospitals, Chennai",
    consultationFee: "₹850",
    about: "Renowned in treating kidney stones, prostate issues, and urinary tract infections."
  },
  {
    id: 11,
    name: "Dr. Renu Das",
    specialization: "Endocrinologist",
    image: "https://images.unsplash.com/photo-1588776814546-8c481f6947a3?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Available Today",
      slots: ["9:00 AM - 10:00 AM", "1:00 PM - 2:00 PM"]
    },
    rating: 4.9,
    experience: "19 years",
    location: "Columbia Asia, Kolkata",
    consultationFee: "₹950",
    about: "Focus on diabetes, thyroid, and hormonal disorders."
  },
  {
    id: 12,
    name: "Dr. Nishant Bansal",
    specialization: "Pulmonologist",
    image: "https://images.unsplash.com/photo-1551601651-2b46dba79f5f?w=150&h=150&fit=crop&crop=face",
    availability: {
      status: "Fully Booked",
      slots: []
    },
    rating: 4.6,
    experience: "13 years",
    location: "Saket City Hospital, Delhi",
    consultationFee: "₹800",
    about: "Expert in asthma, bronchitis, sleep apnea, and COVID-19 recovery."
  }

];

// Context for managing doctor data
const DoctorContext = createContext();

const App = () => {
  const [doctors, setDoctors] = useState([]);
  const [currentView, setCurrentView] = useState('landing');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    setDoctors(doctorsData);
  }, []);

  const navigateToProfile = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentView('profile');
  };

  const navigateToBooking = () => {
    setCurrentView('booking');
  };

  const navigateBack = () => {
    if (currentView === 'booking') {
      setCurrentView('profile');
    } else if (currentView === 'profile') {
      setCurrentView('landing');
      setSelectedDoctor(null);
    }
  };

  const navigateHome = () => {
    setCurrentView('landing');
    setSelectedDoctor(null);
  };

  return (
    <DoctorContext.Provider value={{ doctors, navigateToProfile, navigateToBooking, navigateBack, navigateHome }}>
      <div className="min-h-screen bg-gray-50">
        {currentView === 'landing' && <Landing />}
        {currentView === 'profile' && <Profile doctor={selectedDoctor} />}
        {currentView === 'booking' && <BookingForm doctor={selectedDoctor} />}
      </div>
    </DoctorContext.Provider>
  );
};

const Landing = () => {
  const { doctors, navigateToProfile } = useContext(DoctorContext);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("");

  const specializations = [...new Set(doctors.map(doc => doc.specialization))];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialization = !selectedSpecialization || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Available Today": return "text-green-600 bg-green-50";
      case "Available Tomorrow": return "text-blue-600 bg-blue-50";
      case "Fully Booked": return "text-red-600 bg-red-50";
      case "On Leave": return "text-gray-600 bg-gray-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1 className="title">NirogGyan</h1>
        <p className="subtitle">Book appointments with top healthcare professionals</p>
      </div>

      {/* Search and Filter Section */}
      <div className="search-section">
        <div className="search-controls">
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search by doctor name or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <select
            value={selectedSpecialization}
            onChange={(e) => setSelectedSpecialization(e.target.value)}
            className="specialization-select"
          >
            <option value="">All Specializations</option>
            {specializations.map((spec) => (
              <option key={spec} value={spec}>{spec}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="empty-state">
          <AlertCircle className="empty-icon" />
          <p className="empty-text">No doctors found matching your search criteria.</p>
        </div>
      ) : (
        <div className="doctor-grid">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="card-content">
                <div className="doctor-header">
                  <img src={doctor.image} alt={doctor.name} className="doctor-image" />
                  <div>
                    <h3 className="doctor-name">{doctor.name}</h3>
                    <p className="specialization">{doctor.specialization}</p>
                  </div>
                </div>

                <div className="doctor-meta">
                  <div className="meta-item">
                    <Star className="meta-icon yellow" />
                    <span>{doctor.rating} • {doctor.experience} experience</span>
                  </div>
                  <div className="meta-item">
                    <MapPin className="meta-icon" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="meta-item bold">
                    Consultation: {doctor.consultationFee}
                  </div>
                </div>

                <div className={`status-tag ${getStatusColor(doctor.availability.status)}`}>
                  {doctor.availability.status}
                </div>

                <button
                  onClick={() => navigateToProfile(doctor)}
                  className="view-button"
                >
                  View Profile & Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

  );
};

const Profile = ({ doctor }) => {
  const { navigateBack, navigateToBooking } = useContext(DoctorContext);

  if (!doctor) return <div>Doctor not found.</div>;

  

  const isBookingAvailable = doctor.availability.status !== "Fully Booked" && doctor.availability.status !== "On Leave";

  return (
    <div className="doctor-container">
      <button onClick={navigateBack} className="back-button">
        <ChevronLeft className="icon" />
        Back to Doctors
      </button>

      <div className="doctor-card">
        <div className="doctor-header">
          <div className="doctor-info">
            <img src={doctor.image} alt={doctor.name} className="doctor-photo" />
            <div className="doctor-meta">
              <h1>{doctor.name}</h1>
              <p className="specialization">{doctor.specialization}</p>
              <div className="doctor-tags">
                <div><Star className="icon-star" /> {doctor.rating} Rating</div>
                <div>{doctor.experience} Experience</div>
                <div>Fee: {doctor.consultationFee}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="doctor-body">
          <div className="status-badge">{doctor.availability.status}</div>

          <section>
            <h3>About</h3>
            <p>{doctor.about}</p>
          </section>

          <section>
            <h3>Location</h3>
            <div className="location">
              <MapPin className="icon" />
              {doctor.location}
            </div>
          </section>

          <section>
            <h3>Available Time Slots</h3>
            {doctor.availability.slots.length > 0 ? (
              <div className="slots">
                {doctor.availability.slots.map((slot, i) => (
                  <div key={i} className="slot">
                    <Clock className="icon" />
                    {slot}
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-slots">No slots available at the moment.</p>
            )}
          </section>

          {isBookingAvailable ? (
            <button onClick={navigateToBooking} className="book-btn">Book Appointment</button>
          ) : (
            <button disabled className="book-btn disabled">Booking Not Available</button>
          )}
        </div>
      </div>
    </div>

  );
};

const BookingForm = ({ doctor }) => {
  const { navigateBack, navigateHome } = useContext(DoctorContext);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    selectedSlot: "",
    date: "",
    symptoms: ""
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) newErrors.phone = "Phone number must be 10 digits";
    if (!formData.selectedSlot) newErrors.selectedSlot = "Please select a time slot";
    if (!formData.date) newErrors.date = "Please select a date";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="container">
        <div className="confirmation-card">
          <div className="success-icon">
            <Check className="h-8 w-8 text-green-600" />
          </div>
          <h2>Appointment Confirmed!</h2>
          <p>Your appointment has been successfully booked with {doctor.name}.</p>

          <div className="details-box">
            <h3>Appointment Details:</h3>
            <p><strong>Doctor:</strong> {doctor.name}</p>
            <p><strong>Date:</strong> {formData.date}</p>
            <p><strong>Time:</strong> {formData.selectedSlot}</p>
            <p><strong>Patient:</strong> {formData.name}</p>
            <p><strong>Location:</strong> {doctor.location}</p>
          </div>

          <div className="confirmation-actions">
            <button onClick={navigateHome}>Book Another Appointment</button>
            <p>A confirmation email has been sent to {formData.email}</p>
          </div>
        </div>
      </div>

    );
  }

  return (
    <div className="appointment-container">
      <button onClick={navigateBack} className="back-button">
        <ChevronLeft className="icon" />
        Back to Profile
      </button>

      <div className="form-card">
        <div className="form-header">
          <h2>Book Appointment</h2>
          <p>with {doctor.name} - {doctor.specialization}</p>
        </div>

        <div className="form-body">
          {/* Patient Info */}
          <section className="form-section">
            <h3>Patient Information</h3>
            <div className="input-grid">
              <div className="form-group">
                <label>
                  <User className="icon" /> Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={errors.name ? "input error" : "input"}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="error-text">{errors.name}</p>}
              </div>

              <div className="form-group">
                <label>
                  <Phone className="icon" /> Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={errors.phone ? "input error" : "input"}
                  placeholder="Enter your phone number"
                />
                {errors.phone && <p className="error-text">{errors.phone}</p>}
              </div>
            </div>

            <div className="form-group mt">
              <label>
                <Mail className="icon" /> Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? "input error" : "input"}
                placeholder="Enter your email address"
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>
          </section>

          {/* Appointment Details */}
          <section className="form-section">
            <h3>Appointment Details</h3>
            <div className="input-grid">
              <div className="form-group">
                <label>
                  <Calendar className="icon" /> Preferred Date *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className={errors.date ? "input error" : "input"}
                />
                {errors.date && <p className="error-text">{errors.date}</p>}
              </div>

              <div className="form-group">
                <label>
                  <Clock className="icon" /> Available Time Slots *
                </label>
                <select
                  name="selectedSlot"
                  value={formData.selectedSlot}
                  onChange={handleInputChange}
                  className={errors.selectedSlot ? "input error" : "input"}
                >
                  <option value="">Select a time slot</option>
                  {doctor.availability.slots.map((slot, index) => (
                    <option key={index} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.selectedSlot && <p className="error-text">{errors.selectedSlot}</p>}
              </div>
            </div>
          </section>

          {/* Symptoms */}
          <div className="form-group">
            <label>Symptoms or Reason for Visit (Optional)</label>
            <textarea
              name="symptoms"
              value={formData.symptoms}
              onChange={handleInputChange}
              rows={3}
              className="input textarea"
              placeholder="Please describe your symptoms or reason for the visit..."
            />
          </div>

          {/* Consultation Fee */}
          <div className="consultation-fee-box">
            <div className="fee-row">
              <span>Consultation Fee:</span>
              <span className="fee-amount">{doctor.consultationFee}</span>
            </div>
            <p className="fee-note">Payment can be made at the time of consultation</p>
          </div>

          {/* Submit */}
          <button type="button" onClick={handleSubmit} className="submit-button">
            Confirm Appointment
          </button>
        </div>
      </div>
    </div>

  );
};

export default App;