import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "../../../supabase.js";
export default function ServiceInfo() {
    const [isLoading, setIsLoading] = useState(true);
const [service, setService] = useState(null);
const [related, setRelated] = useState([]);
const {slug, serviceId} = useParams();
const [error, setError] = useState(null);
useEffect(()=>{
    const fetchService = async () => {
        setIsLoading(true);
        setError(null);
        setService(null);
        setRelated([]);
        try {
            const {data, error} = await supabase
                .from('services')
                .select('*')
                .eq('id', serviceId)
                .maybeSingle();
            if(error) throw error;
            if(data===null){
                setService(null);
                return;
            }
            setService(data);
            const{data: others , error: relatedError} = await supabase 
            .from('services')
            .select('*')
            .eq('category_id', data.category_id)
            .neq('id', serviceId)
            .limit(3)
            if(relatedError) throw relatedError;
            setRelated(others || []);
        }
        catch(error){
            console.error('Error fetching service:', error);
            setError('Failed to load service details. Please try again later.');
        }
        finally{
            setIsLoading(false);
        }
    };

    fetchService();
}, [serviceId]);

if (isLoading) {
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="w-10 h-10 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin" ></div>
        </div>
    )
}

if(error){
    return(
    <p className="text-center text-red-500">{error}</p>
)
}

if(service===null && !isLoading){
    return(
    <p className="text-center text-red-500">Service not found.</p>
)
}
    return (
        <section className="bg-[#FDF2F4] min-h-screen py-12">
            <div className='mx-auto px-4 max-w-6xl'>
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 font-body text-sm text-[#8C4A5D] mb-8">
                    <Link to="/" className="hover:text-[#9E3656] transition-colors">
                       Home
                    </Link>
                    <ChevronRight aria-hidden="true"/>
                    <Link to={`/services/${slug}`} className="hover:text-[#9E3656] transition-colors">
                        Services
                    </Link>
                    <ChevronRight aria-hidden="true"/>
                    <span className="text-[#4A1525] font-medium">{service.name}</span>
                </nav>
            </div>
        </section>
    )
}
