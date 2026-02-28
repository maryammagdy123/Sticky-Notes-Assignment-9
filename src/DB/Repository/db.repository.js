export class DBRepository {
  constructor(model) {
    this.Model = model;
  }

  // ===== CREATE =====
  async create(data) {
    return this.Model.create(data);
  }

  // ===== READ =====
  async findOne(filter = {}, projection = null, options = {}) {
    return this.Model.findOne(filter, projection, options);
  }

  async find(filter = {}, projection = null, options = {}) {
    return this.Model.find(filter, projection, options);
  }

  async findById(id, projection = null, options = {}) {
    return this.Model.findById(id, projection, options);
  }

  // ===== UPDATE =====
  async updateOne(filter, data, options = {}) {
    return this.Model.updateOne(filter, data, options);
  }

  async updateById(id, data, options = {}) {
    return this.Model.findByIdAndUpdate(id, data, { new: true, ...options });
  }

  async updateMany(filter, data, options = {}) {
    return this.Model.updateMany(filter, data, { new: true, ...options });
  }

  // ===== findAndUpdate =====
  async findByIdAndUpdate(filter, data, options = {}) {
    const { populate, ...restOptions } = options;

    let query = this.Model.findByIdAndUpdate(filter, data, {
      new: true,
      runValidators: true,
      ...restOptions,
    });

    if (populate) {
      query = query.populate(populate);
    }

    return query;
  }
  async replaceOne(filter, newData, options = {}) {
    const { populate, ...restOptions } = options;

    let query = this.Model.replaceOne(filter, newData, {
      new: true,
      runValidators: true,
      ...restOptions,
    });

    if (populate) {
      query = query.populate(populate);
    }

    return await query;
  }
  async findOneAndReplace(filter, newData, options = {}) {
    const { populate, ...restOptions } = options;

    let query = this.Model.findOneAndReplace(filter, newData, {
      new: true,
      runValidators: true,
      ...restOptions,
    });

    if (populate) {
      query = query.populate(populate);
    }

    return await query;
  }

  // ===== DELETE =====
  async deleteOne(filter, options = {}) {
    return this.Model.deleteOne(filter, options);
  }

  async deleteById(id, options = {}) {
    return this.Model.findByIdAndDelete(id, options);
  }
  async deleteMany(filter, options = {}) {
    return this.Model.deleteMany(filter, options);
  }

  // ===== COUNT =====
  async countDocuments(filter = {}) {
    return this.Model.countDocuments(filter);
  }
  // ===== AGGREGATE =====
  async aggregate(pipeline) {
    return this.Model.aggregate(pipeline);
  }
}
