const mongoose = require("mongoose");
const { default: slugify } = require("slugify");

const BootcampSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a name"],
      unique: true,
      trim: true,
      maxlength: [50, "Name cannot be more than 50 character"],
    },
    slug: String,
    description: {
      type: String,
      required: [true, "Please add a name"],
      maxlength: [500, "Name cannot be more than 50 character"],
    },
    website: {
      //match:[/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/,'Please use a valid URL with HTTP or HTTPS']
    },
    phone: {
      type: String,
      maxlength: [20, "Phone number cannot be longer than 20 characters"],
    },
    email: {
      type: String,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please add a valid email"],
    },
    address: {
      type: String,
      required: [true, "Please add an adress"],
    },
    location: {
      type: {
        type: String,
        enum: ["Point"],
      },
      coordinates: {
        type: [Number],

        index: "2dsphere",
      },
      formattedAddress: String,
      street: String,
      city: String,
      state: String,
      zipcode: String,
      country: String,
    },
    carrers: {
      type: [String],
      required: true,
      enum: [
        "Web Development",
        "Mobile Development",
        "UI/UX",
        "Data Science",
        "Bussiness",
        "Other",
      ],
    },
    averageCost: Number,
    photo: {
      type: String,
      default: "no-photo.jpg",
    },
    housing: {
      type: Boolean,
      default: false,
    },
    jobAssistance: {
      type: Boolean,
      default: false,
    },
    jobGurantee: {
      type: Boolean,
      default: false,
    },
    acceptGi: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
BootcampSchema.pre("save", function (next) {
  this.slug = slugify(this.name, { lower: true });
  next();
});
BootcampSchema.pre("save", function (next) {
  this.location = {
    type: "Point",
    coordinates: [-71.0936, 42.3496], // Example: Hardcoded Boston coordinates
    formattedAddress: "233 Bay State Rd Boston MA 02215",
    street: "233 Bay State Rd",
    city: "Boston",
    state: "MA",
    zipcode: "02215",
    country: "US",
  };
  next();
});
//Cascade delete ourses when a bootcamp is deleted
BootcampSchema.pre('deleteOne', async function (next){
    console.log(`courses being removed from bootcamp ${this._id}`);
    await this.model('Course').deleteMany({bootcamp:this._id});
    next();
})
//Reverse Populate with virtuals
BootcampSchema.virtual("courses", {
  ref: "Course",
  localField: "_id",
  foreignField: "bootcamp",
  justOne: false,
});
module.exports = mongoose.model("Bootcamp", BootcampSchema);
