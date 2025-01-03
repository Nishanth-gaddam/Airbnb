const Joi = require('joi');

module.exports.listingSchema=Joi.object({
    listing:Joi.object({
        title:Joi.string().required(),
        discription:Joi.string().required(),
        price:Joi.number().required().min(0),
        country:Joi.string().required(),
        image:Joi.string().allow("",null),
        location:Joi.string().required(),
    }).required(),
});

module.exports.reviewSchema=Joi.object({
    review:Joi.object({
        comment:Joi.string().required(),
        rating:Joi.number().required().max(5).min(1),
    }).required(),
});