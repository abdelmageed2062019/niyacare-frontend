import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Search, Loader2 } from "lucide-react";
import { FilterSidebar } from "./FilterSidebar";
import { DoctorCard } from "./DoctorCard";
import { BookingModal } from "./BookingModal";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import {
  fetchDoctors,
  setFilters,
  clearFilters as clearDoctorFilters,
} from "../../store/slices/doctorSlices";
import { fetchSpecialties } from "../../store/slices/specialtiesSlice";

export default function FindSpecialist() {
  const dispatch = useAppDispatch();

  const {
    filtered: doctors,
    loading: doctorsLoading,
    error: doctorsError,
    all: allDoctors,
  } = useAppSelector((state) => state.doctors);

  const { data: specialties, loading: specialtiesLoading } = useAppSelector(
    (state) => state.specialties
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);
  const [sortedDoctors, setSortedDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    dispatch(fetchSpecialties());
    dispatch(fetchDoctors());
  }, [dispatch]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (selectedSpecialty === "All Specialties") {
        dispatch(
          setFilters({
            specialty: "",
            search: searchTerm,
          })
        );
      } else {
        dispatch(
          setFilters({
            specialty: selectedSpecialty,
            search: searchTerm,
          })
        );
      }
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchTerm, selectedSpecialty, dispatch]);

  useEffect(() => {
    let sorted = [...doctors];

    sorted.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.doctorInfo?.rating || 0) - (a.doctorInfo?.rating || 0);
        case "experience":
          return (
            (b.doctorInfo?.experience || 0) - (a.doctorInfo?.experience || 0)
          );
        case "distance": {
          const aDistance = parseFloat(a.doctorInfo?.distance || "0");
          const bDistance = parseFloat(b.doctorInfo?.distance || "0");
          return aDistance - bDistance;
        }
        case "price": {
          const aPrice = a.doctorInfo?.consultationFee || 0;
          const bPrice = b.doctorInfo?.consultationFee || 0;
          return aPrice - bPrice;
        }
        default:
          return 0;
      }
    });

    setSortedDoctors(sorted);
  }, [doctors, sortBy]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedSpecialty("All Specialties");
    setSelectedLocation("");
    dispatch(clearDoctorFilters());
  };

  const isLoading = doctorsLoading || specialtiesLoading;

  const specialtiesList = [
    {
      name: "All Specialties",
      icon: null,
      count: allDoctors.length,
    },
    ...specialties.map((spec) => ({
      name: spec.name,
      icon: null,
      count: allDoctors.filter(
        (doc) => doc.doctorInfo?.specialty?.name === spec.name
      ).length,
    })),
  ];

  return (
    <div className="min-h-screen mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <div className="lg:col-span-1">
            <FilterSidebar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              selectedSpecialty={selectedSpecialty}
              setSelectedSpecialty={setSelectedSpecialty}
              selectedLocation={selectedLocation}
              setSelectedLocation={setSelectedLocation}
              sortBy={sortBy}
              setSortBy={setSortBy}
              showFilters={showFilters}
              setShowFilters={setShowFilters}
              specialties={specialtiesList}
            />
          </div>

          {/* Main Content - Doctor List */}
          <div className="lg:col-span-3">
            <div className="">
              {/* Error Display */}
              {doctorsError && (
                <Card className="shadow-lg border-0 bg-red-50 backdrop-blur-sm mb-6">
                  <CardContent className="p-6">
                    <div className="text-red-600 text-center">
                      <p className="font-semibold">Error loading doctors</p>
                      <p className="text-sm mt-1">{doctorsError}</p>
                      <Button
                        variant="outline"
                        onClick={() => dispatch(fetchDoctors())}
                        className="mt-3"
                      >
                        Try Again
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-gray-600">
                    {isLoading && (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Loading specialists...
                      </span>
                    )}
                    {!isLoading && (
                      <>
                        {selectedSpecialty !== "All Specialties" &&
                          `Showing ${selectedSpecialty}s`}
                        {searchTerm && ` matching "${searchTerm}"`}
                        {!searchTerm &&
                          selectedSpecialty === "All Specialties" &&
                          `Found ${sortedDoctors.length} specialists`}
                      </>
                    )}
                  </p>
                </div>
                {(searchTerm || selectedSpecialty !== "All Specialties") && (
                  <Button
                    variant="outline"
                    onClick={clearFilters}
                    className="flex items-center gap-2"
                  >
                    <X className="w-4 h-4" />
                    Clear Filters
                  </Button>
                )}
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="space-y-4 mt-6">
                  {[...Array(3)].map((_, index) => (
                    <Card
                      key={index}
                      className="shadow-lg border-0 bg-white/80 backdrop-blur-sm"
                    >
                      <CardContent className="p-6">
                        <div className="animate-pulse">
                          <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                            <div className="flex-1 space-y-2">
                              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                              <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Doctor Cards */}
              {!isLoading && (
                <div className="space-y-4">
                  {sortedDoctors.map((doctor) => (
                    <DoctorCard
                      key={doctor.id}
                      doctor={{
                        ...doctor,
                        specialty:
                          doctor.doctorInfo?.specialty?.name || "General",
                        specializations:
                          doctor.doctorInfo?.specializations || [],
                        rating: doctor.doctorInfo?.rating || 0,
                        experience: doctor.doctorInfo?.experience || 0,
                        distance: doctor.doctorInfo?.distance || "0km",
                        consultationFee:
                          doctor.doctorInfo?.consultationFee || 0,
                        availability:
                          doctor.doctorInfo?.availability || "Available",
                        image:
                          doctor.doctorInfo?.image ||
                          "/api/placeholder/100/100",
                      }}
                      onBookAppointment={setSelectedDoctor}
                    />
                  ))}
                </div>
              )}

              {/* No Results */}
              {!isLoading && sortedDoctors.length === 0 && !doctorsError && (
                <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
                  <CardContent className="p-12 text-center space-y-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">
                      No specialists found
                    </h3>
                    <p className="text-gray-600">
                      Try adjusting your search criteria or browse all available
                      specialists.
                    </p>
                    <Button
                      onClick={clearFilters}
                      className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                    >
                      View All Specialists
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {selectedDoctor && (
        <BookingModal
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
          onConfirm={() => {
            alert("Appointment booked successfully!");
            setSelectedDoctor(null);
          }}
        />
      )}
    </div>
  );
}
