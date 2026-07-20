import { supabaseAdmin } from "../config/supabase.js";

export const getAllUsers = async (req, res) => {
  try {
    const { data, error } =
      await supabaseAdmin.auth.admin.listUsers();

    if (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }

    res.status(200).json({
      success: true,
      totalUsers: data.users.length,
      users: data.users
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};