const { default: CustomerTestimonials } = require("@/components/satisfiedCustomerReviewsComponents/CustomerTestimonials")
const { default: ReviewsHeader } = require("@/components/satisfiedCustomerReviewsComponents/ReviewsHeader")
const { default: VideoTestimonial } = require("@/components/satisfiedCustomerReviewsComponents/VideoTestimonial")

const satisfiedCustomerReviews = () => {
    return (
        <>
            <ReviewsHeader />
            <CustomerTestimonials />
            <VideoTestimonial />
        </>
    )
}

export default satisfiedCustomerReviews