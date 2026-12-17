variable "greeting" {
  default = "Hello from Terraform"
}

output "message" {
  value = "${var.greeting} on Nx Cloud CI"
}
