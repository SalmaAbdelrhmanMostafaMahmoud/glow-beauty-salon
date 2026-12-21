import React from "react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../../supabase.js";
export default function PopularServices() {
    const [services, setServices] = useState([]);
    useEffect(() => {
        const fetchPopularServices = async () => {
            try {
                const {data:servicesData, error } = await supabase
                    .from('services')
                    .select('*')
                    .eq('popular', true)
                if (error) throw error;
                setServices(servicesData);
            } catch (error) {
                console.error('Error fetching popular services:', error);
            }
        }
        fetchPopularServices();
    }, []);
    return (
        <section id="popular-services" className="bg-[#FDF2F4] py-16 scroll-mt-20">
            <div className="px-4 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-[#4A1525]">
                        Popular Services
                    </h2>
                    <p className="font-body text-[#8C4A5D] mt-3 max-w-xl mx-auto">
                        Discover our most sought-after services that our customers love.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <Link
                            key={service.id}
                            to={`/services/${service.category_id}/${service.id}`}
                            className="group block bg-white border border-rose-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={service.image || "/placeholder.jpg"}
                                    alt={service.name}
                                    loading="lazy"
                                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="font-display text-xl font-bold text-[#4A1525] mb-2">
                                    {service.name}
                                </h3>
                                <p className="text-l text-[#8C4A5D] font-body">Starts from</p>
                                <p className="text-[#8C4A5D] text-sm leading-relaxed font-body">${Number(service.price)}</p>
                                <span className=" mt-4 inline-block bg-[#9E3656] text-white px-5 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-[#6A2238] hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300">
                                    View service →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}