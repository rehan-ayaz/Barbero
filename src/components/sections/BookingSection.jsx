import { useState } from 'react';
import {
    barberoBookingHeading,
    barberoBookingMessages,
    barberoBookingServices,
    barberoOpeningHours,
} from '../../data/booking';
import { barberoClearFieldError, barberoSubmitForm } from '../../utils/forms';
import { BarberoDatePicker } from '../common/DatePicker';
import { BarberoSectionHeading } from '../common/SectionHeading';
import { BarberoTimePicker } from '../common/TimePicker';

function BarberoBookingForm({ onPickerOpenChange }) {
    const [openPicker, setOpenPicker] = useState(null);

    const handlePickerOpen = (name, isOpen) => {
        setOpenPicker((current) => {
            const next = isOpen ? name : current === name ? null : current;
            onPickerOpenChange?.(Boolean(next));
            return next;
        });
    };

    return (
        <form
            name="contactForm"
            id="contact_form"
            data-barbero-form=""
            data-barbero-booking=""
            method="post"
            action={barberoBookingMessages.action}
            className="barbero-form-dark"
            noValidate
            onSubmit={barberoSubmitForm}
        >
            <div className="row g-4">
                <div className="col-lg-12">
                    <div className="barbero-field-set mb-3 wow fadeInUp" data-wow-delay=".15s">
                        <input
                            type="text"
                            name="name"
                            id="name"
                            className="form-control"
                            placeholder="Your Name"
                            required
                            onInput={barberoClearFieldError}
                        />
                    </div>
                    <div className="barbero-field-set mb-3 wow fadeInUp" data-wow-delay=".25s">
                        <input
                            type="email"
                            name="email"
                            id="email"
                            className="form-control"
                            placeholder="Your Email"
                            required
                            onInput={barberoClearFieldError}
                        />
                    </div>
                    <div className="barbero-field-set mb-3 wow fadeInUp" data-wow-delay=".35s">
                        <input
                            type="tel"
                            name="phone"
                            id="phone"
                            className="form-control"
                            placeholder="Your Phone"
                            required
                            onInput={barberoClearFieldError}
                        />
                    </div>
                    <div className="barbero-field-set mb-3 wow fadeInUp" data-wow-delay=".45s">
                        <select
                            name="service"
                            aria-label="Select Service"
                            id="service"
                            className="form-control"
                            required
                            defaultValue=""
                            onChange={barberoClearFieldError}
                        >
                            <option value="" disabled>
                                Select Service
                            </option>
                            {barberoBookingServices.map((service) => (
                                <option key={service}>{service}</option>
                            ))}
                        </select>
                    </div>
                    <div className="row g-3 mb-3" style={openPicker ? { position: 'relative', zIndex: 50 } : undefined}>
                        <div
                            className="col-md-6 wow fadeInUp"
                            data-wow-delay=".55s"
                            style={openPicker === 'date' ? { position: 'relative', zIndex: 50 } : undefined}
                        >
                            <div className="barbero-field-set">
                                <BarberoDatePicker
                                    id="date"
                                    name="date"
                                    ariaLabel="Appointment Date"
                                    required
                                    onOpenChange={(open) => handlePickerOpen('date', open)}
                                />
                            </div>
                        </div>
                        <div
                            className="col-md-6 wow fadeInUp"
                            data-wow-delay=".65s"
                            style={openPicker === 'time' ? { position: 'relative', zIndex: 50 } : undefined}
                        >
                            <div className="barbero-field-set">
                                <BarberoTimePicker
                                    id="time"
                                    name="time"
                                    ariaLabel="Appointment Time"
                                    required
                                    onOpenChange={(open) => handlePickerOpen('time', open)}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="barbero-field-set mb-3 wow fadeInUp" data-wow-delay=".75s">
                        <textarea
                            name="message"
                            id="message"
                            className="form-control barbero-h-100px"
                            placeholder="Special Requests (Optional)"
                        />
                    </div>
                </div>
            </div>
            <div id="submit" className="wow fadeInUp" data-wow-delay=".9s">
                <input
                    type="submit"
                    id="send_message"
                    defaultValue={barberoBookingMessages.submitLabel}
                    className="barbero-btn-main"
                />
            </div>
            <div id="success_message" data-barbero-feedback="success" role="status" className="barbero-success">
                {barberoBookingMessages.successMessage}
            </div>
            <div id="error_message" data-barbero-feedback="failure" role="alert" className="barbero-error">
                {barberoBookingMessages.errorMessage}
            </div>
        </form>
    );
}

function BarberoOpeningHours() {
    return (
        <div className="mx-lg-2">
            <div className="barbero-bg-none text-light">
                {barberoOpeningHours.map(({ day, hours, delay, closed }) => (
                    <div
                        key={day}
                        className={
                            closed
                                ? 'barbero-bg-none d-flex justify-content-between align-items-center pt-3 wow fadeInUp'
                                : 'barbero-bg-none d-flex justify-content-between align-items-center py-3 border-bottom border-secondary wow fadeInUp'
                        }
                        data-wow-delay={delay}
                    >
                        <span className="text-white">{day}</span>{' '}
                        <span className={closed ? 'text-warning' : 'barbero-fw-500'}>{hours}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function BarberoBookingSection({ home = false }) {
    const [calendarOpen, setCalendarOpen] = useState(false);

    return (
        <section
            id="section-booking"
            className="pb-0 text-light"
            style={calendarOpen ? { position: 'relative', zIndex: 50 } : undefined}
        >
            <div className="container">
                {home && (
                    <BarberoSectionHeading
                        {...barberoBookingHeading}
                        rowClassName="row g-4"
                        colClassName="col-lg-6 offset-lg-3 text-center"
                        subtitleClassName="barbero-subtitle wow fadeInUp mb-3"
                        subtitleDelay={undefined}
                        titleDelay=".2s"
                        descriptionClassName="col-lg-8 offset-lg-2 wow fadeInUp"
                        descriptionDelay={undefined}
                        afterContent={<div className="barbero-spacer-single" />}
                    />
                )}
                <div className="row g-4 gx-5">
                    <div
                        className="col-lg-6 wow fadeInLeft"
                        data-wow-duration=".9s"
                        style={calendarOpen ? { position: 'relative', zIndex: 50 } : undefined}
                    >
                        <div className="barbero-relative">
                            <BarberoBookingForm onPickerOpenChange={setCalendarOpen} />
                        </div>
                    </div>
                    <div className="col-lg-6 wow fadeInRight" data-wow-duration=".9s">
                        <BarberoOpeningHours />
                    </div>
                </div>
            </div>
        </section>
    );
}
