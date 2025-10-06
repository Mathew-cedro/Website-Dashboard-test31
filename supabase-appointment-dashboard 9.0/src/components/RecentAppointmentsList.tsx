import React from 'react';
import { Appointment } from '../types';
import { useSettings } from '../contexts/SettingsContext';

interface RecentAppointmentsListProps {
  appointments: Appointment[];
}

const AppointmentItem: React.FC<{ appointment: Appointment, index: number }> = ({ appointment, index }) => {
  const { settings } = useSettings();
  const statusColor = appointment.Status === 'Completed' ? 'text-green-500' :
                      appointment.Status === 'Scheduled' ? 'text-blue-500' :
                      appointment.Status === 'Cancelled' ? 'text-red-500' :
                      'text-yellow-500';

  const animationClass = settings.animationsEnabled ? 'animate-slide-in-up' : '';

  return (
    <li 
      className={`bg-bg-primary p-4 rounded-md border border-border-primary flex justify-between items-center ${animationClass}`}
      style={{ animationDelay: settings.animationsEnabled ? `${index * 100}ms` : '0ms' }}
    >
      <div>
        <p className="font-bold text-text-primary">{appointment.Appt_type}</p>
        <p className={`text-sm font-semibold ${statusColor}`}>{appointment.Status}</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-text-secondary">
          {new Date(appointment.Appt_DateTime).toLocaleDateString()}
        </p>
        <p className="text-xs text-text-secondary">
          {new Date(appointment.Appt_DateTime).toLocaleTimeString()}
        </p>
      </div>
    </li>
  );
};

const RecentAppointmentsList: React.FC<RecentAppointmentsListProps> = ({ appointments }) => {
  const { settings } = useSettings();
  const animationClass = settings.animationsEnabled ? 'animate-fade-in' : '';

  return (
    <section className={`mt-6 ${animationClass}`}>
       <div className="bg-bg-secondary p-6 rounded-lg shadow-sm border border-border-primary">
            <h2 className="text-xl font-bold text-text-primary mb-4">
                Recent Appointments
            </h2>
            {appointments.length > 0 ? (
                <ul className="space-y-3">
                {appointments.map((appt, index) => (
                    <AppointmentItem key={appt.Appt_ID} appointment={appt} index={index} />
                ))}
                </ul>
            ) : (
                <div className="text-center p-6 rounded-lg bg-bg-primary border border-border-primary">
                    <p className="text-text-secondary">No recent appointments to display.</p>
                </div>
            )}
       </div>
    </section>
  );
};

export default RecentAppointmentsList;
