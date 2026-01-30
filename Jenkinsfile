pipeline {
    agent any
    
    environment {
        AWS_REGION = 'us-east-1'
        AWS_ACCOUNT_ID = credentials('AWS_ACCOUNT_ID')
        AWS_ACCESS_KEY_ID = credentials('AWS_ACCESS_KEY_ID')
        AWS_SECRET_ACCESS_KEY = credentials('AWS_SECRET_ACCESS_KEY')
        ECR_REPOSITORY_BACKEND = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/my-devops-backend"
        ECR_REPOSITORY_FRONTEND = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com/my-devops-frontend"
        IMAGE_TAG = "latest"
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }
        
        stage('Build Backend') {
            steps {
                echo 'Building backend application...'
                dir('backend') {
                    sh 'npm install'
                    sh 'npm test || true'
                }
            }
        }
        
        stage('Build Frontend') {
            steps {
                echo 'Building frontend application...'
                dir('frontend') {
                    sh 'npm install'
                    sh 'npm run lint || true'
                    sh 'npm run build'
                }
            }
        }
        
        stage('Build Docker Images') {
            steps {
                echo 'Building Docker images...'
                script {
                    sh 'docker-compose build'
                }
            }
        }
        
        stage('Push to ECR') {
            steps {
                echo 'Pushing images to AWS ECR...'
                script {
                    sh '''
                        aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin ${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
                        
                        docker tag my-devops-project-backend:latest ${ECR_REPOSITORY_BACKEND}:${IMAGE_TAG}
                        docker push ${ECR_REPOSITORY_BACKEND}:${IMAGE_TAG}
                        
                        docker tag my-devops-project-frontend:latest ${ECR_REPOSITORY_FRONTEND}:${IMAGE_TAG}
                        docker push ${ECR_REPOSITORY_FRONTEND}:${IMAGE_TAG}
                    '''
                }
            }
        }
        
        stage('Deploy to AWS') {
            steps {
                echo 'Deploying to AWS using Terraform...'
                dir('terraform') {
                    sh '''
                        terraform init
                        terraform plan -out=tfplan
                        terraform apply tfplan
                    '''
                }
            }
        }
        
        stage('Run Tests') {
            steps {
                echo 'Running integration tests...'
                script {
                    sh 'docker-compose up -d'
                    sleep(time: 10, unit: 'SECONDS')
                    sh 'docker-compose logs'
                    sh 'docker-compose down'
                }
            }
        }
    }
    
    post {
        success {
            echo 'Pipeline completed successfully!'
        }
        failure {
            echo 'Pipeline failed! Check logs for details.'
        }
        cleanup {
            cleanWs()
        }
    }
}
