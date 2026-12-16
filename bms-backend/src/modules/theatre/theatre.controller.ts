import type { RequestHandler, Response } from "express";
import TheatreService from "./theatre.services";

const theatreNotFound = (res: Response) => {
  res.status(404).json({ success: false, message: "Theatre not found" });
};

const createTheatre: RequestHandler = async (req, res, next) => {
  try {
    const theatre = await TheatreService.createTheatre(req.body);
    res.status(201).json({
      success: true,
      message: "theatre created successfully",
      data: theatre,
    });
  } catch (error) {
    next(error);
  }
};

const getAllTheatres: RequestHandler = async (_req, res, next) => {
  try {
    const theatres = await TheatreService.getAllTheatres();
    res.status(200).json({ theatres });
  } catch (error) {
    next(error);
  }
};

const getTheatreById: RequestHandler = async (req, res, next) => {
  try {
    const theatre = await TheatreService.getTheatreById(req.params.id);
    if (!theatre) return theatreNotFound(res);
    res.status(200).json({ theatre });
  } catch (error) {
    next(error);
  }
};

const getTheatreByState: RequestHandler = async (req, res, next) => {
  try {
    const theatres = await TheatreService.getTheatresByState(req.params.state);
    res.status(200).json({ theatres });
  } catch (error) {
    next(error);
  }
};

const getTheatresByCity: RequestHandler = async (req, res, next) => {
  try {
    const theatres = await TheatreService.getTheatresByCity(req.params.city);
    res.status(200).json({ theatres });
  } catch (error) {
    next(error);
  }
};

const getAllCities: RequestHandler = async (_req, res, next) => {
  try {
    const cities = await TheatreService.getAllCities();
    res.status(200).json({ cities });
  } catch (error) {
    next(error);
  }
};

const updateTheatre: RequestHandler = async (req, res, next) => {
  try {
    const theatre = await TheatreService.updateTheatre(req.params.id, req.body);
    if (!theatre) return theatreNotFound(res);
    res.status(200).json({
      success: true,
      message: "Theatre updated successfully",
      data: theatre,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTheatre: RequestHandler = async (req, res, next) => {
  try {
    const theatre = await TheatreService.deleteTheatre(req.params.id);
    if (!theatre) return theatreNotFound(res);
    res.status(200).json({
      success: true,
      message: "Theatre deleted successfully",
      data: theatre,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createTheatre,
  getAllTheatres,
  getTheatreById,
  getTheatreByState,
  getTheatresByCity,
  getAllCities,
  updateTheatre,
  deleteTheatre,
};
