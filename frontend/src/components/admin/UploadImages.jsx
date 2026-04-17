import React from "react";
import AdminLayout from "../layout/AdminLayout";

import MetaData from "../layout/MetaData";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const UploadImages = () => {
    return (
        <AdminLayout>
        <div className="row wrapper">
            <div className="col-10 col-lg-8 mt-5 mt-lg-0">
                <form className="shadow rounded bg-body" enctype="multipart/form-data">
                <h2 className="mb-4">Upload Product Images</h2>

                <div className="mb-3">
                    <label htmlFor="customFile" className="form-label">Choose Images</label>

                    <div className="custom-file">
                    <input
                        type="file"
                        name="product_images"
                        className="form-control"
                        id="customFile"
                        multiple
                    />
                    </div>

                    <div className="new-images my-4">
                    <p className="text-warning">New Images:</p>
                    <div className="row mt-4">
                        <div className="col-md-3 mt-2">
                        <div className="card">
                            <img
                                src=""
                                alt="Card"
                                className="card-img-top p-2"
                                style={{width: "100%", height: "80px"}}
                            />
                            <button
                                style={{backgroundColor: "#dc3545", borderColor: "#dc3545"}}
                                type="button"
                                className="btn btn-block btn-danger cross-button mt-1 py-0"
                            >
                                <i className="fa fa-times"></i>
                            </button>
                        </div>
                        </div>
                    </div>
                    </div>

                    <div className="uploaded-images my-4">
                    <p className="text-success">Product Uploaded Images:</p>
                    <div className="row mt-1">
                        <div className="col-md-3 mt-2">
                        <div className="card">
                            <img
                                src=""
                                alt="Card"
                                className="card-img-top p-2"
                                style={{width: "100%", height: "80px"}}
                            />
                            <button
                                style={{backgroundColor: "#dc3545", borderColor: "#dc3545"}}
                                className="btn btn-block btn-danger cross-button mt-1 py-0"
                                disabled="true"
                                type="button"
                            >
                                <i className="fa fa-trash"></i>
                            </button>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>

                <button id="register_button" type="submit" className="btn w-100 py-2">
                    Upload
                </button>
                </form>
            </div>
        </div>
        </AdminLayout>
    )
};

export default UploadImages;