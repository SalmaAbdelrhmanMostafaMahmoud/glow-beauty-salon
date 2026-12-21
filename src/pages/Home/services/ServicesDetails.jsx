import React from "react";
import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "../../../supabase.js";

export default function ServicesDetails() {
    const [isLoading, setIsLoading] = useState(true);
    const [category, setCategory] = useState(null);
    const [services, setServices] = useState([]);
    const { slug } = useParams();

    useEffect(() => {
        const fetchCategory = async () => {
            setIsLoading(true);
            try {
                const { data, error } = await supabase
                    .from('service_categories')
                    .select('*')
                    .eq('slug', slug)
                    .single();
                if (error) throw error;
                setCategory(data);
                const { data: servicesData, error: servicesError } = await supabase
                    .from('services')
                    .select('*')
                    .eq('category_id', data.id);
                if (servicesError) throw servicesError;
                setServices(servicesData);
            } catch (error) {
                console.error('Error fetching category:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchCategory();
    }, [slug]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="w-10 h-10 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin" ></div>
            </div>
        )
    }

    return (
        <section id="services-details" className="bg-[#FDF2F4] py-16 scroll-mt-16">
            <div className="px-4 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-[#4A1525] font-bold text-3xl md:text-4xl font-display">
                        {category?.name}
                    </h1>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div key={service.id} className="group block bg-white border border-rose-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="overflow-hidden">
                                <img
                                    src={service.image || "/placeholder.jpg"}
                                    alt={service.name}
                                    loading="lazy"
                                    onError={(e) => { e.target.src = "/placeholder.jpg" }}
                                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h2 className="text-xl font-bold text-[#4A1525] font-display mb-2">{service.name}</h2>
                                <p className="text-l text-[#8C4A5D] font-body">Starts from</p>
                                <p className="text-[#8C4A5D] text-sm leading-relaxed font-body">${Number(service.price)}</p>
                                <Link
                                    to={`/services/${slug}/${service.id}`}
                                    className=" mt-3 inline-block bg-[#9E3656] text-white px-5 py-2 rounded-full text-sm font-medium shadow-sm hover:bg-[#6A2238] hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300">
                                    View Details →
                                </Link>

                            </div>
                        </div>
                    ))
                    }
                </div>
            </div>
        </section>
    )
}